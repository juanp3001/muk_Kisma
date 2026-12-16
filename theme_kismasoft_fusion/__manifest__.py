{
    "name": "Kismasoft Fusion — Website Theme",
    "summary": "Tema visual corporativo de Kismasoft para Odoo 18",
    "version": "18.0.1.0.0",
    "category": "Theme/Corporate",
    "license": "LGPL-3",
    "depends": ["website"],
    "data": ["views/pages.xml"],
    "assets": {
        "web.assets_frontend": [
            "theme_kismasoft_fusion/static/src/scss/fusion.scss",
            "theme_kismasoft_fusion/static/src/js/store.js",
        ],
    },
    "installable": True,
    "application": False,
}