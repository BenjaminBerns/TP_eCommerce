import { Header } from "../components/organism/Header";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function ConfirmationPage() {
    const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "" });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const navigate = useNavigate();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Order submitted with:", formData);
        setIsSubmitted(true);
    };

    return (
        <>
            <Header />
            <main>
                <div className="container">
                    {!isSubmitted ? (
                        <div>
                            <h1>Checkout</h1>
                            <form onSubmit={handleSubmit}>
                                <div>
                                    <label htmlFor="firstName">First Name</label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="lastName">Last Name</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <button type="submit">Place Order</button>
                                <button type="button" onClick={() => navigate("/cart")}>Back to Cart</button>
                            </form>
                        </div>
                    ) : (
                        <div>
                            <h1>Order Confirmed!</h1>
                            <p>Thank you for your order, {formData.firstName}!</p>
                            <p>A confirmation email has been sent to {formData.email}</p>
                            <button onClick={() => navigate("/")}>Back to Home</button>
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}