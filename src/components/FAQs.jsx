import React from "react";

export default function FAQs() {
  return (
    <section className="py-5">
      <div className="container">
        <div className="section-box">
          <h2 className="text-dark pb-4">Customer Questions & Answers</h2>
          <div id="myaccordion">
            {/* Card 1: Finding Products */}
            <div className="card">
              <div className="card-header py-4 fw-bold" data-bs-toggle="collapse" data-bs-target="#collapse1">
                HOW CAN I BUY My COMPUTER?
              </div>
              <div className="collapse" data-bs-parent="#myaccordion" id="collapse1">
                <div className="card-body">
                  You can visit our retail locations to explore our range of computers, laptops, and accessories, or you can browse and purchase online through our website or authorized resellers.
                </div>
              </div>
            </div>
            {/* Card 2: Employment */}
            <div className="card">
              <div className="card-header py-4 fw-bold" data-bs-toggle="collapse" data-bs-target="#collapse2">
                HOW CAN I WORK FOR YOUR COMPUTER STORE?
              </div>
              <div className="collapse" data-bs-parent="#myaccordion" id="collapse2">
                <div className="card-body">
                  We're always looking for tech enthusiasts and skilled professionals to join our team. For opportunities in our corporate offices or retail locations, please send us your resume. Our HR team will review your submission and contact you if there’s a matching position.
                </div>
              </div>
            </div>
            {/* Card 3: Becoming a Specialist */}
            <div className="card">
              <div className="card-header py-4 fw-bold" data-bs-toggle="collapse" data-bs-target="#collapse3">
                HOW DO I BECOME A COMPUTER SPECIALIST?
              </div>
              <div className="collapse" data-bs-parent="#myaccordion" id="collapse3">
                <div className="card-body">
                  We are always on the lookout for knowledgeable individuals with a passion for technology. For details on becoming a computer specialist or technician, please visit our careers page for more information and application details.
                </div>
              </div>
            </div>
            {/* Card 4: Order Tracking */}
            <div className="card">
              <div className="card-header py-4 fw-bold" data-bs-toggle="collapse" data-bs-target="#collapse4">
                WHERE IS MY ORDER?
              </div>
              <div className="collapse" data-bs-parent="#myaccordion" id="collapse4">
                <div className="card-body">
                  <h5>TRACK YOUR ORDER</h5>
                  You can check the status of your order at any time using your order number. We strive to provide the most accurate delivery estimates for your convenience. Please note that estimated delivery dates apply to in-stock items and may vary depending on shipping details.
                  <h5 className="pt-3">START TRACKING</h5>
                  To view your order status and history, simply sign in to your account.
                </div>
              </div>
            </div>
            {/* Card 5: Returns/Exchanges */}
            <div className="card">
              <div className="card-header py-4 fw-bold" data-bs-toggle="collapse" data-bs-target="#collapse5">
                CAN I RETURN OR EXCHANGE A COMPUTER?
              </div>
              <div className="collapse" data-bs-parent="#myaccordion" id="collapse5">
                <div className="card-body">
                  If you're not completely satisfied with your purchase, you can return the unused product for a full refund or exchange it for another item. Please review our return policy for detailed instructions. Note that some products may have specific return conditions.
                  <p className="text-danger pt-2 fst-italic">
                    If you choose to return your order in-store, please bring your order confirmation or proof of purchase.
                  </p>
                </div>
              </div>
            </div>
            {/* Card 6: Order Cancellation */}
            <div className="card">
              <div className="card-header py-4 fw-bold" data-bs-toggle="collapse" data-bs-target="#collapse6">
                HOW DO I CANCEL MY ORDER?
              </div>
              <div className="collapse" data-bs-parent="#myaccordion" id="collapse6">
                <div className="card-body">
                  If your order was placed within the last 60 minutes and you need to cancel, please log into your account and select the order you wish to cancel, or use the cancellation link in your order confirmation email. Once processed, you will receive a cancellation confirmation.
                </div>
              </div>
            </div>
            {/* Card 7: Payment Methods */}
            <div className="card">
              <div className="card-header py-4 fw-bold" data-bs-toggle="collapse" data-bs-target="#collapse7">
                WHAT FORMS OF PAYMENT CAN I USE?
              </div>
              <div className="collapse" data-bs-parent="#myaccordion" id="collapse7">
                <div className="card-body">
                  For online orders, we accept various payment methods:
                  <ul className="pt-2">
                    <li>
                      <h6 className="d-inline">Credit and Debit Cards :</h6> Visa, MasterCard, and American Express.
                    </li>
                    <li>
                      <h6 className="d-inline">Bank Transfer :</h6> Available for online purchases.
                    </li>
                    <li>
                      <h6 className="d-inline">Cash on Delivery :</h6> Pay with cash upon delivery.
                    </li>
                    <li>
                      <h6 className="d-inline">PayPal :</h6> Accepted for international orders at selected retailers.
                    </li>
                    <li>
                      <h6 className="d-inline">Mobile Payments :</h6> Apple Pay and Google Pay are accepted.
                    </li>
                    <li>
                      <h6 className="d-inline">Gift Cards :</h6> Available for in-store and online purchases.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Card 8: Additional Questions */}
            <div className="card">
              <div className="card-header py-4 fw-bold" data-bs-toggle="collapse" data-bs-target="#collapse8">
                CAN'T FIND THE ANSWER YOU'RE LOOKING FOR?
              </div>
              <div className="collapse" data-bs-parent="#myaccordion" id="collapse8">
                <div className="card-body">
                  Contact our <a href="/contact">customer service</a> for further assistance.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
