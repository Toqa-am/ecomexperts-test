import QuantityStepper from "./QuantityStepper";

export default function ItemReview({ item }) {


    return (
        <>
            <div className={item.product.category == "plan" ? "bundle-item plan-bundle" : "bundle-item"}>
                <div className="details">
                    <img
                        className={item.product.category === "plan" ? "plan-img" : ""}
                        src={
                            item.product.category === "plan" ||
                                item.product.category === "accessories"
                                ? item.product.image
                                : item.variant.image
                        }
                        alt=""
                    />                    <div className="name text-center align-middle">
                        <span>
                            {item.product.name}
                        </span>
                    </div>
                    {item.product.category == "plan" ? "" : <QuantityStepper item={item} />}


                </div>
                <div className="price">
                    {item.variant.compareAtPrice && item.variant.compareAtPrice !== item.variant.price ? <span className="before">${Math.round((item.variant.compareAtPrice * item.quantity + Number.EPSILON) * 100) / 100}{item.product.category == "plan" ? <span>/mo</span> : ""}</span> : ""}


                    {item.variant.price == 0 ? <span className="after">Free</span> : <span className="after">${Math.round((item.variant.price * item.quantity + Number.EPSILON) * 100) / 100}{item.product.category == "plan" ? <span>/mo</span> : ""} </span>}
                </div>
            </div>
        </>
    )
}