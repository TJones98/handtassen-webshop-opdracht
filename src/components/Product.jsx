function Product({spanText, productImage, altText, description, price}) {
    return (
        <>
            <article>
                <span>{spanText}</span>
                <img src={productImage} alt={altText} />
                <p>{description}</p>
                <h4>{price}</h4>
            </article>
        </>
    );
}

export default Product;