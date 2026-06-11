import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

function Pnf() {
    return (
        <>
            <Header />
            <div style={{ Width: "100%", height: "50%" }}>
                <img style={{ margin: "auto", width: "50%", display: "block", boxShadow: "5px", height: "600px" }}
                    src="https://png.pngtree.com/png-clipart/20210829/original/pngtree-page-not-found-png-image_6674563.jpg"

                    alt="img"
                    loading="lazy"
                />
            </div>
            <Footer />
        </>
    )
}

export default Pnf