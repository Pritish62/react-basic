import Product from "./Product.jsx";


function ProductTab() {

    const styles = {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    };
    return <>
        <div style={styles}>
            <Product title="Logitech MX Master" idx={0} />
            <Product title="Portronic Mouse" idx={1} />
            <Product title="Soundcore by Anchor Headfone" idx={2} />
            <Product title="Asus VivoBook " idx={3} />
        </div>
    </>
}

export default ProductTab;