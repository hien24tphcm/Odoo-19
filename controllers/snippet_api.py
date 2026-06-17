from odoo import http
from odoo.http import request

class SnippetApiController(http.Controller):
    
    @http.route('/api/top10_products', type='json', auth='public', website=True)
    def get_top10_products(self):
        domain = [('sale_ok', '=', True), ('is_published', '=', True)]
        
        # Truy vấn trên product.template để lấy dữ liệu chung của sản phẩm hiển thị trên web
        products = request.env['product.template'].sudo().search(
            domain, order='sales_count desc', limit=10
        )
        
        product_data = []
        for product in products:
            product_data.append({
                'id': product.id,
                'name': product.name,
                'description': product.description_sale or 'Đang cập nhật mô tả...',
                'sales_count': int(product.sales_count) if product.sales_count else 100, # Lấy số liệu thực tế, mặc định 100 nếu rỗng
                'price': product.list_price,
                'url': f'/shop/product/{product.id}',
                'image_url': f'/web/image/product.template/{product.id}/image_256', # Dùng size 256 để tối ưu tốc độ load
            })
            
        return {'products': product_data}