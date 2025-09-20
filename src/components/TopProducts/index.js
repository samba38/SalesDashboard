import { useEffect, useState } from "react";
import './index.css'
const TopProducts=(props)=>{
   const {startDate, endDate}=props
    const [topProducts, setTopProducts]=useState([])
    useEffect(()=>{
         
        const fetchTopProducts=async()=>{
            const start = startDate.toISOString().split("T")[0];
            const end = endDate.toISOString().split("T")[0];
            const apiUrl=`https://backendlogic-csvx.onrender.com/analytics/top-products?startDate=${start}&endDate=${end}`
            const response=await fetch(apiUrl)
            const data=await response.json()
           
            setTopProducts(data)
        }
        fetchTopProducts()
    },[startDate, endDate])
 return (
    <>
     <ul>
        {topProducts.map((product)=>(
            <div key={product.productId}>
            <li key={product.productId} className="top-product-list">
                <p className="top-product-list-id">{product.productId}</p>
                <p className="top-product-list-sold">{product.totalSold}</p>
            </li>
             <hr className="line-product"/>
            </div>
        ))}
        
     </ul>
    </>
 )
}

export default TopProducts;