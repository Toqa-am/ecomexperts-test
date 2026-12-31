import satisfaction from "../../../assets/images/Satisfaction-Badge.png"
import Badge from "../../../components/ui/Badge"
import Button from "../../../components/ui/Button";
import { useBundle } from "../../../hooks/useBundle";
import { useBundleSummary } from "../../../hooks/useBundleSummary";
import saveSystem from "../../../utils/saveSystem";


export default function ReviewFooter() {

  const { state } = useBundle();

  const bundleSummary = useBundleSummary();
  const totalSelected = bundleSummary.totalSelected;
  const costPerMonth=Math.round(((totalSelected.totalAfter)/12 + Number.EPSILON) * 100) / 100

  const saveMySystem = () => {
    saveSystem(state);
  }
  return (
    <div className="review-footer md:pt-5 lg:pt-0">
      <div>
        <div>
          <div className="total md:!flex-col lg:!flex-row">
            <div className="flex gap-6.25">
              <img src={satisfaction} className="satisfaction md:!size-[131px] lg:!size-[78px]" alt="" />
              <div className="guarantee-desc hidden md:block lg:hidden">
                <div className="title !text-[18px] mb-5">
                  30-day hassle-free returns

                </div>
                <span>
                  If you're not totally in love with the product, we will refund you 100%.
                </span>
              </div>
            </div>

            <div className="price-badge md:!flex-row lg:!flex-col justify-between md:w-full lg:w-auto">
              <Badge text={"as low as $"+costPerMonth+"/mo"} />
              <div className="price">
                <span className="before">${totalSelected.totalBefore}</span>

                <span className="after">${totalSelected.totalAfter}</span>
              </div>
            </div>

          </div>
          <div className="checkout">
            <p className="savings">
              Congrats! You’re saving ${totalSelected.saving} on your security bundle!
            </p>
            <Button text={"Checkout"} onClick/>

          </div>
        </div>
      </div>

      <a className="save-system" href="" onClick={(e) => { e.preventDefault(); saveMySystem() }}>Save my system for later</a>
    </div>
  )
}
