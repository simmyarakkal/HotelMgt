// import React from 'react'

// function Contact() {
//   return (
//     <div>Contact</div>
//   )
// }

// export default Contact
import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

function Contact() {

  return (

    <>

      <Header />

      <div className="bg-gray-100 min-h-screen py-12 px-5">

        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">

          <div className="grid md:grid-cols-2">

            {/* Left Side */}

            <div className="bg-blue-600 text-white p-10 flex flex-col justify-center">

              <h1 className="text-4xl font-bold mb-6">

                Contact Us

              </h1>

              <p className="mb-8 text-lg">

                Have questions about bookings or hotels?
                Feel free to contact us.

              </p>

              <div className="space-y-5">

                <p>📍 Address: Kerala, India</p>

                <p>📞 Phone: +91 9876543210</p>

                <p>✉ Email: hotelbooking@gmail.com</p>

              </div>

            </div>


            {/* Right Side */}

            {/* Right Side */}

            <div className="p-6">

              <h2 className="text-3xl font-semibold mb-6">

                Our Location

              </h2>

              <div className="rounded-xl overflow-hidden shadow-lg">

                <iframe
                  title="Google Map"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d31381.035349133097!2d76.2363243!3d10.529826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1780858445490!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                >

                </iframe>

              </div>

            </div>

          </div>

        </div>

      </div>

      <Footer />

    </>

  )

}

export default Contact