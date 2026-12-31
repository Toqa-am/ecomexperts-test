import { useBundleSummary } from "../../../hooks/useBundleSummary";
import shippingImg from "../../../assets/images/shipping.svg"
import GroupReview from "./GroupReview";
import ReviewFooter from "./ReviewFooter";

export default function ReviewPanel() {
    const bundleSummary = useBundleSummary()
    const groupedProducts = bundleSummary.groupedProducts;





    return (
        <div className="bundle-review flex md:!grid lg:!grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1">
            <div className="pannnel-header block md:hidden lg:block">
                <h3 className="panel-title">
                    Review
                </h3>
            </div>
            <div className="review-panel col-span-1">
                <div className="review-panel-header">

                    <h2 className="title">
                        Your security system
                    </h2>
                    <p className="title-desc">Review your personalized protection system designed to keep what matters most safe.</p>
                </div>
                <div className="review-panel-content ">
                    <GroupReview title="Cameras" items={groupedProducts.cameras} />
                    <GroupReview title="Sensors" items={groupedProducts.sensors} />
                    <GroupReview title="Accessories" items={groupedProducts.accessories} />
                    <GroupReview title="Plan" items={groupedProducts.plan} />

                    <div className="review-bundle">
                        <div className="bundle-item">
                            <div className="details">
                                <img

                                    src={shippingImg}
                                    alt=""
                                />
                                <div className="name text-center align-middle">
                                    <span>
                                        Fast Shipping
                                    </span>
                                </div>


                            </div>
                            <div className="price">
                                <span className="before">$5.99</span>

                                <span className="after">Free</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <ReviewFooter />




        </div>
    )
}
