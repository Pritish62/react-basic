import Price  from "./price";
import './product.css'
function Product ({ title, idx }) {
    const oldPrices = ["12,590", "550", "3500", "55000"];
    const newPrices = ["9999", "350", "2800", "46000"];
    const descriptions = [
        ["8000 DPI and durabel","wireless mouse"], 
        ["LithIon bettery", "best in budget"], 
        ["high quelity sound", "active noise canceletion"],
         ["budget laptop under 50k", "intel iRIS graphics"]
        ]; 
    return (
        <div className="Product">
            <h3>{title}</h3>
            <p>{descriptions[idx][0]}</p>
            <p>{descriptions[idx][1]}</p>

            <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} />
        </div>
    )
}

export default Product;