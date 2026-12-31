import Badge from "../../components/ui/Badge";
import QuantityStepper from "../review/components/QuantityStepper";
import Variant from "./Variant";
import { useBundle } from "../../hooks/useBundle";
import { createBundleItem } from "../../utils/bundleHelpers";
import { useBundleSummary } from "../../hooks/useBundleSummary";
import Button from "../../components/ui/Button";

export default function ProductCard({ product }) {

  let productSelected: boolean = false;
  const bundle = useBundleSummary()


  for (const item of bundle.selectedProducts) {
    if (item.product.name == product.name) {
      productSelected = true;
    }



  }




  const { state, dispatch } = useBundle();

  const activeVariantId =
    state.activeVariants[product.id] ??
    product.initialActiveVariantId;

  const activeVariant = product.variants.find(
    (variant) => variant.id === activeVariantId
  );

  if (!activeVariant) return null;

  const quantity = state.quantities[activeVariant.id] ?? 0;


  const selectedItem = createBundleItem(
    product,
    activeVariant,
    quantity
  );


  const handleVariantSelect = (variantId: string) => {
    dispatch({
      type: "SELECT_VARIANT",
      productId: product.id,
      variantId,
    });
  };

  return (
    <div className={productSelected ? " productCard selected-product " : " productCard "}>
      <div className="img-badge">
        {product.discountBadge ? <Badge text={product.discountBadge} /> : ""}

        <img src={product.image} alt="" />
      </div>
      <div className="product-details">
        <div className="title-desc">
          <h3>
            {product.name}
          </h3>
          <span>
            {product.description}
            <br />
            <span >Learn More</span>
          </span>
        </div>

        {/* Variants */}
        {product.category == "plan" ? <Button added={quantity > 0 ? true : false} text={quantity > 0 ? "Plan Added" : "Add Plan"} onClick={() => { }} /> : ""}
        {product.category !== "plan" ?
          <>

            <div className="variants">
              {(product.variants).map((variant) => {
                return (

                  variant.name == "Default" ? "" : <Variant variant={variant} selected={variant.id === activeVariantId}
                    onClick={() => handleVariantSelect(variant.id)} />
                )
              })}


            </div>
            {/* Quantity and Price */}

            <div className="productCard-footer">
              <QuantityStepper item={selectedItem} />

              <div className="price">
                {selectedItem.variant.compareAtPrice ? <span className="before">${selectedItem.variant.compareAtPrice}</span> : ""}

                <span className="after">${selectedItem.variant.price}</span>
              </div>
            </div>
          </>

          : ""}

      </div>
    </div>
  )
}
