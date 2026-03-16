import { ProductButtons, ProductCard, ProductImage, ProductTitle } from "../components"
import { products } from "../data/products"

const product = products[0]

export const ShoppingPage = () => {

    return (
        <div>
            <h1>Shooping Store</h1>
            <hr />

            <ProductCard
                key={product.id}
                product={product}
                initialValues={{
                    count: 4,
                    maxCount: 10
                }}
            >
                {
                    ({ reset, count, isMaxCountReached, maxCount, increaseBy }) => (
                        <>
                            <ProductImage />
                            <ProductTitle />
                            <ProductButtons />

                            {/* <button onClick={reset}>Reset</button>
                            <button onClick={() => increaseBy(-2)}>-2</button>
                            {
                                (!isMaxCountReached && <button onClick={() => increaseBy(2)}>+2</button>)
                            }
                            
                            <span>{ count } - { maxCount }</span> */}
                        </>
                    )
                }
            </ProductCard>


        </div>
    )
}
