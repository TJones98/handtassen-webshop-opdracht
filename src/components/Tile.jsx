function Tile({isPhotoTile, image, altText, title, children}) {
    switch (isPhotoTile) {
        case true:
            return (
                <>
                    <section>
                        <img src={image} alt={altText} />
                    </section>
                </>
            )
        default:
            return (
                <>
                    <section>
                        <h2>{title}</h2>
                        <div>
                            {children}
                        </div>
                    </section>
                </>
            )
    }
}

export default Tile;