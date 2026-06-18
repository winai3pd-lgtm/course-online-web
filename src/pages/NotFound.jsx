import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container text-center mt-5">
      <h1 className="display-1 text-danger">404</h1>

      <h3>ไม่พบหน้าที่คุณต้องการ</h3>

      <Link to="/" className="btn btn-primary mt-3">
        กลับหน้าแรก
      </Link>
    </div>
  );
}

export default NotFound;