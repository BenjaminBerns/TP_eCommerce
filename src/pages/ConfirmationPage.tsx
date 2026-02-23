import { Header } from "../components/organism/Header";
import { Product } from "../components/organism/Product";
import { MOCK_PRODUCTS } from "../data/mockProducts";

export function ConfirmationPage() {
    return (
    <>
        <Header />
        <div style={{ padding: 24 }}>
            <h1>Confirmation</h1>
        </div>

    </>
    );
}