import type { GroupReviewProps } from '../../../types/bundle.types'
import ItemReview from './ItemReview'

export default function GroupReview({ title, items }: GroupReviewProps) {

  return (
    <div className="review-bundle">
    <h4>
        {title}
    </h4>
    {items.map((item, index) => (
        <div key={item.variant.id}>
    <ItemReview item={item} />
    </div>
    ))}


</div>
  )
}
