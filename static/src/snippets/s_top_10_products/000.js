/** @odoo-module **/

import publicWidget from "@web/legacy/js/public/public_widget";
import { rpc } from "@web/core/network/rpc";

publicWidget.registry.Top10Products = publicWidget.Widget.extend({
    selector: '.s_top_10_products',
    events: {
        'click .js_show_more_btn': '_onClickShowMore',
    },
    
    start: function () {
        this.itemsToShow = 3; // Số lượng hiển thị ban đầu
        this._fetchAndRenderProducts();
        return this._super.apply(this, arguments);
    },
    
    _fetchAndRenderProducts: function () {
        const container = this.el.querySelector('.js_top_products_container');
        const showMoreContainer = this.el.querySelector('.js_show_more_container');
        
        rpc('/api/top10_products', {}).then((data) => {
            const products = data.products;
            container.innerHTML = ''; 
            
            if (!products || products.length === 0) {
                container.innerHTML = '<div class="text-center">Chưa có sản phẩm nào.</div>';
                return;
            }
            
            products.forEach((product, index) => {
                // Giấu các item có index >= 3
                const displayStyle = index < this.itemsToShow ? 'flex' : 'none';
                
                const productHTML = `
                    <div class="card flex-row align-items-center p-3 border rounded-4 bg-white product-item" style="display: ${displayStyle}; gap: 1rem;">
                        <div style="min-width: 120px; width: 120px; height: 120px; flex-shrink: 0;">
                            <img src="${product.image_url}" class="w-100 h-100 rounded-3" style="object-fit: cover;" alt="${product.name}"/>
                        </div>
                        
                        <div class="d-flex flex-column justify-content-between w-100 h-100">
                            <div>
                                <h5 class="card-title fw-bold text-uppercase mb-1">${product.name}</h5>
                                <p class="card-text text-muted small mb-0" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                                    ${product.description}
                                </p>
                            </div>
                            
                            <div class="d-flex justify-content-between align-items-end mt-2">
                                <a href="${product.url}" class="btn btn-success text-white fw-bold px-3 py-1" style="background-color: #28a745; border-radius: 6px;">Mua Ngay</a>
                                
                                <div class="d-flex align-items-center gap-3">
                                    <span class="fw-bold small">Số lượng mua: <span class="text-success">${product.sales_count}</span></span>
                                    <button class="btn btn-light bg-white border border-secondary-subtle rounded-3 p-1 js_add_cart" data-product-id="${product.id}">
                                        <i class="fa fa-shopping-cart fa-lg px-1"/>
                                    </button>
                                    <button class="btn btn-light bg-white border border-secondary-subtle rounded-3 p-1 js_add_wishlist" data-product-id="${product.id}">
                                        <i class="fa fa-heart-o fa-lg px-1"/>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                container.insertAdjacentHTML('beforeend', productHTML);
            });

            // Nếu tổng số sản phẩm lớn hơn số lượng hiển thị ban đầu, hiện nút Xem thêm
            if (products.length > this.itemsToShow) {
                showMoreContainer.classList.remove('d-none');
            }
            
        }).catch((err) => {
            container.innerHTML = '<div class="text-center text-danger">Lỗi kết nối máy chủ.</div>';
            console.error(err);
        });
    },

    _onClickShowMore: function (ev) {
        ev.preventDefault();
        const container = this.el.querySelector('.js_top_products_container');
        const hiddenItems = container.querySelectorAll('.product-item[style*="display: none"]');
        
        // Hiển thị toàn bộ các item đang ẩn
        hiddenItems.forEach(item => {
            item.style.setProperty('display', 'flex', 'important');
        });
        
        // Ẩn nút "Xem thêm" đi
        const showMoreContainer = this.el.querySelector('.js_show_more_container');
        showMoreContainer.classList.add('d-none');
    }
});