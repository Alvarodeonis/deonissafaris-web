#!/usr/bin/env python3
"""Lee las cifras del informe semanal directamente de las APIs de Google (sin navegador).

Uso:  python3 scripts/informe/datos_google.py [FIN AAAA-MM-DD] > datos-brutos.json
      (FIN = último día de la semana, por defecto ayer; la semana son los 7 días que acaban en FIN)

Credenciales: cuenta de servicio de solo lectura
  informe-semanal@deonissafaris-informe.iam.gserviceaccount.com
  (proyecto de Google Cloud «deonissafaris-informe», cuenta de Google de Álvaro).
La clave NO está en el repositorio (es público): se lee de $GOOGLE_INFORME_KEY o de
/mnt/project-files/claves/google-informe.json (carpeta privada del proyecto).

Necesita: pip install google-analytics-data google-api-python-client google-auth
"""
import datetime as dt
import json
import os
import sys

from google.oauth2 import service_account
from google.analytics.data_v1beta import BetaAnalyticsDataClient
from google.analytics.data_v1beta.types import (
    DateRange, Dimension, Metric, RunReportRequest, FilterExpression, Filter, OrderBy,
)
from googleapiclient.discovery import build

PROPIEDAD_GA = "properties/569614929"
SITIO_SC = "sc-domain:deonissafaris.com"
CLAVE = os.environ.get("GOOGLE_INFORME_KEY", "/mnt/project-files/claves/google-informe.json")
SCOPES = [
    "https://www.googleapis.com/auth/analytics.readonly",
    "https://www.googleapis.com/auth/webmasters.readonly",
]
CONTACTOS = ["clic_whatsapp", "clic_telefono", "clic_correo", "presupuesto_enviado", "formulario_contacto"]
LECTURA = ["video_reproducido", "noticia_leida", "guia_leida"]


def rango(fin, dias):
    ini = fin - dt.timedelta(days=dias - 1)
    return DateRange(start_date=ini.isoformat(), end_date=fin.isoformat())


def informe(ga, dims, mets, rangos, filtro=None, limite=250, orden=None):
    req = RunReportRequest(
        property=PROPIEDAD_GA,
        dimensions=[Dimension(name=d) for d in dims],
        metrics=[Metric(name=m) for m in mets],
        date_ranges=rangos,
        limit=limite,
    )
    if filtro:
        req.dimension_filter = filtro
    if orden:
        req.order_bys = [OrderBy(metric=OrderBy.MetricOrderBy(metric_name=orden), desc=True)]
    res = ga.run_report(req)
    filas = []
    for r in res.rows:
        fila = {d: v.value for d, v in zip(dims, r.dimension_values)}
        fila.update({m: float(v.value) if "." in v.value else int(v.value) for m, v in zip(mets, r.metric_values)})
        filas.append(fila)
    return filas


def filtro_eventos(nombres):
    return FilterExpression(filter=Filter(field_name="eventName",
                                          in_list_filter=Filter.InListFilter(values=nombres)))


def dimensiones_propias(ga):
    """Parámetros de evento registrados como dimensiones personalizadas (programa, video, titulo...)."""
    meta = ga.get_metadata(name=f"{PROPIEDAD_GA}/metadata")
    return sorted(d.api_name for d in meta.dimensions if d.api_name.startswith("customEvent:"))


def main():
    fin = dt.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else dt.date.today() - dt.timedelta(days=1)
    cred = service_account.Credentials.from_service_account_file(CLAVE, scopes=SCOPES)
    ga = BetaAnalyticsDataClient(credentials=cred)

    semana = rango(fin, 7)
    semana_ant = rango(fin - dt.timedelta(days=7), 7)
    d30 = rango(fin, 30)
    d30_ant = rango(fin - dt.timedelta(days=30), 30)
    tot = ["sessions", "totalUsers", "screenPageViews"]

    out = {
        "semana": {"inicio": semana.start_date, "fin": semana.end_date},
        "totales": {
            "semana": informe(ga, [], tot, [semana]),
            "semana_anterior": informe(ga, [], tot, [semana_ant]),
            "30_dias": informe(ga, [], tot, [d30]),
            "30_dias_anteriores": informe(ga, [], tot, [d30_ant]),
        },
        "canales": informe(ga, ["sessionDefaultChannelGroup"], ["sessions"], [semana], orden="sessions"),
        "paises": informe(ga, ["country"], ["totalUsers", "sessions"], [semana], orden="totalUsers", limite=15),
        "paginas": informe(ga, ["pagePath"], ["screenPageViews", "userEngagementDuration"], [semana],
                           orden="screenPageViews", limite=1000),
        "eventos_contacto": informe(ga, ["eventName"], ["eventCount"], [semana], filtro_eventos(CONTACTOS)),
        "eventos_lectura": informe(ga, ["eventName"], ["eventCount"], [semana], filtro_eventos(LECTURA)),
        "contactos_por_pagina": informe(ga, ["eventName", "pagePath"], ["eventCount"], [semana],
                                        filtro_eventos(CONTACTOS), orden="eventCount"),
        "lectura_por_pagina": informe(ga, ["eventName", "pagePath", "pageTitle"], ["eventCount"], [semana],
                                      filtro_eventos(LECTURA), orden="eventCount"),
    }
    propias = dimensiones_propias(ga)
    out["dimensiones_propias"] = propias
    for p in ("customEvent:video", "customEvent:titulo"):
        if p in propias:
            out["videos_" + p.split(":")[1]] = informe(
                ga, [p], ["eventCount"], [semana], filtro_eventos(["video_reproducido"]), orden="eventCount")

    sc = build("searchconsole", "v1", credentials=cred, cache_discovery=False)

    def consulta(ini, fin_, dims, filas=100):
        body = {"startDate": ini, "endDate": fin_, "dimensions": dims, "rowLimit": filas}
        return sc.searchanalytics().query(siteUrl=SITIO_SC, body=body).execute().get("rows", [])

    out["google"] = {
        "semana": consulta(semana.start_date, semana.end_date, []),
        "semana_anterior": consulta(semana_ant.start_date, semana_ant.end_date, []),
        "busquedas": consulta(semana.start_date, semana.end_date, ["query"], 250),
        "paginas": consulta(semana.start_date, semana.end_date, ["page"], 100),
        "aviso": "Search Console va 2-3 días por detrás: los últimos días de la semana pueden salir incompletos.",
    }
    json.dump(out, sys.stdout, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
