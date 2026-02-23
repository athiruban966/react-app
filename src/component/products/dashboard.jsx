import { useEffect, useState } from "react";
import axios from "axios";
import { ProductCardNew } from "./productpreview";
export const Dashboard = () => {

    const [productList, setProductList] = useState([]);

    async function getProducts() {
    try {
        const res = await axios.get("https://dummyjson.com/products");
        const data = res.data;
        console.log("data",data.products)
        setProductList(data.products);
        console.log("product",productList)
    } catch (error) {
        console.log(error);
    }
}

    useEffect(() => {
        getProducts();
    }, [])

    return (
        <div>
            {/* <h1>Product Dashboard</h1> */}
            <div className="grid grid-cols-5 gap-3 p-4">
                {
                    productList.map((product) => (
                        <ProductCardNew key={product.id} product={product} />
                    ))
                }
                </div>
            {/* <Link className="text-blue-500 underline mx-2" to="productList">Product List</Link>
            <Link className="text-blue-500 underline mx-2"  to="productPreview">Product Preview</Link> */}
            
        </div>
    )
}