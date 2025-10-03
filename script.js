// scripts.js - manipulação do modal, quantidade e carrinho 

document.addEventListener('DOMContentLoaded', function () {
    const viewButtons = document.querySelectorAll('.view-product');
    const productModalEl = document.getElementById('productModal');
    const bsModal = new bootstrap.Modal(productModalEl);

    const modalTitle = document.getElementById('modalTitle');
    const modalPrice = document.getElementById('modalPrice');
    const modalDesc = document.getElementById('modalDesc');
    const modalTips = document.getElementById('modalTips');
    const modalThumbs = document.getElementById('modalThumbs');
    const modalMainImage = document.getElementById('modalMainImage');
    const modalPromo = document.getElementById('modalPromo');

    const qtyInput = document.getElementById('qtyInput');
    const qtyPlus = document.getElementById('qtyPlus');
    const qtyMinus = document.getElementById('qtyMinus');
    const addToCartBtn = document.getElementById('addToCartBtn');

    const toastEl = document.getElementById('cartToast');
    const toast = new bootstrap.Toast(toastEl);

    // button add
    document.querySelectorAll('.add-quick').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const name = card.dataset.name;
            toastEl.querySelector('.toast-body').textContent = `${name} adicionado ao carrinho`;
            toast.show();
        })
    })

    viewButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');

        // pega os dados do produto
        const name = card.dataset.name;
        const price = card.dataset.price;
        const desc = card.dataset.desc;
        const tips = card.dataset.tips;
        const images = JSON.parse(card.dataset.images);

        // preenche os elementos do modal
        modalTitle.textContent = name;
        modalPrice.textContent = price;
        modalDesc.textContent = desc;
        modalTips.textContent = tips;

        modalMainImage.src = images[0];
        modalThumbs.innerHTML = "";
        images.forEach(img => {
            const thumb = document.createElement("img");
            thumb.src = img;
            thumb.className = "img-thumbnail";
            thumb.style.width = "80px";
            thumb.addEventListener("click", () => {
                modalMainImage.src = img;
            });
            modalThumbs.appendChild(thumb);
        });

        // abre o modal
        bsModal.show();
    });
});


    // quantidade
    qtyPlus.addEventListener('click', () => { qtyInput.value = Number(qtyInput.value) + 1; });
    qtyMinus.addEventListener('click', () => { if (Number(qtyInput.value) > 1) qtyInput.value = Number(qtyInput.value) - 1; });

    // Add ao carrinho modal
    addToCartBtn.addEventListener('click', () => {
        const title = modalTitle.textContent;
        const qty = Number(qtyInput.value);
        toastEl.querySelector('.toast-body').textContent = `${qty} x ${title} adicionado ao carrinho`;
        toast.show();
        bsModal.hide();
    })


});
