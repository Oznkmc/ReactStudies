import React from "react";
import "./App.css";

function Product(props) {
    return (
        <div className="card">
            <h2 className="title">Ürün Bilgileri</h2>

            <img className="product-image" src={props.img} alt="ürün" />

            <div className="info">
                <p><strong>İsim:</strong> {props.productName}</p>
                <p><strong>Fiyat:</strong> {props.ProductPrice}</p>
            </div>
        </div>
    );
}

export default Product;


