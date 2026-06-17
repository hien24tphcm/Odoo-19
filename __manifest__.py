{
    "name": "Odoo  19 Custom Top10 Products",
    "summary": "Custom Top10 Products for Odoo 19",
    "version": "19.0.1.0.0",
    "category": "Website/Website",
    "depends":["website"],
    "data": [
        "views/top10_products_template.xml",
        "views/top10_products.xml",
    ],
    "assets": {
        "web.assets_frontend": [
            "odoo_19_custom/static/src/snippets/s_top_10_products/000.js",
        ],
    },
    "installable": True,
    "application": False,
    "license": "LGPL-3",

}