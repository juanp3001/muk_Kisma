{
    "name": "Kisma — Asistente Virtual Flotante",
    "summary": "Botón flotante Kisma y bienvenida en el sitio web",
    "version": "18.0.1.0.0",
    "category": "Website",
    "license": "LGPL-3",
    "depends": ["website"],
    "data": ["views/kisma_widget.xml"],
    "assets": {
        "web.assets_frontend": [
            "kismasoft_ai_assistant/static/src/scss/kisma.scss",
            "kismasoft_ai_assistant/static/src/js/kisma.js",
        ],
    },
    "installable": True,
    "application": False,
}