import { Link } from 'react-router-dom'
import BrandAttribution from '@/components/product/BrandAttribution'
import { buildPath } from '@/routes/paths'
import { discountPercent, formatPrice } from '@/lib/format'
import { PRODUCT_SIZES, productSrcSet } from '@/lib/images'

/**
 * The one product card, shared by the Home carousel and the Collections grid,
 * and intended for the Product Detail page's related-products row in Phase 2.
 *
 * Design doc "Product Cards" + §6.1:
 *   - 4:5 image on a `--kf-sand` ground, which shows through while the image
 *     loads and letterboxes anything that isn't a clean 4:5
 *   - name (Manrope 500 / 15px / ink), brand byline, price
 *   - hover scales the *image* to 1.04 over 400ms — no card lift, no shadow,
 *     no border appearing
 *
 * `attribution="short"` renders "by X" for tight layouts like the carousel;
 * the default renders "Sold by X".
 */
export default function ProductCard({ product, attribution = 'full', index = 0 }) {
  const discount = discountPercent(product.price, product.originalPrice)

  return (
    <article className="group">
      <Link
        to={buildPath.product(product.id)}
        className="focus-visible:outline-gold block focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <div className="bg-sand relative aspect-4/5 overflow-hidden">
          <img
            src={product.image}
            srcSet={productSrcSet(product.image)}
            sizes={PRODUCT_SIZES}
            alt={product.imageAlt}
            width="800"
            height="1000"
            loading={index < 4 ? 'eager' : 'lazy'}
            // The first card is the LCP element on Collections; telling the
            // browser so lets it start that fetch ahead of the rest of the row.
            fetchPriority={index === 0 ? 'high' : undefined}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[400ms] ease-out motion-safe:group-hover:scale-[1.04]"
          />

          {discount ? (
            <span className="bg-gold text-ink text-eyebrow absolute top-0 left-0 px-3 py-1.5 uppercase">
              {discount}% Off
            </span>
          ) : null}
        </div>

        <h3 className="text-ink font-body mt-4 text-[15px] leading-snug font-medium">
          {product.name}
        </h3>

        <BrandAttribution brand={product.brand} variant={attribution} />

        <p className="mt-2 flex items-baseline gap-2 text-sm">
          <span className="text-ink font-semibold">{formatPrice(product.price)}</span>
          {product.originalPrice ? (
            <>
              <span className="text-muted line-through">{formatPrice(product.originalPrice)}</span>
              <span className="sr-only">reduced from {formatPrice(product.originalPrice)}</span>
            </>
          ) : null}
        </p>
      </Link>
    </article>
  )
}
