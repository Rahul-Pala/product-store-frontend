import ProductForm from "./ProductForm";
import AdminProductList from "./AdminProductList";

function AdminDashboard() {
    return (
        <div>
            <h1>Admin Dashboard</h1>

            <ProductForm />

            <hr />

            <h2>Manage Products</h2>

            <AdminProductList />
        </div>
    );
}

export default AdminDashboard;