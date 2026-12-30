import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { HttpError, useHttp } from "../../hooks/http.hook";
import type { ILoginForm, ILoginResponse } from "../../types/auth.types";

const Login = () => {
  const { register, handleSubmit, formState: { isSubmitting, errors } } = useForm<ILoginForm>();
  const { request, error, loading } = useHttp();
  const navigate = useNavigate();

  const onSubmit = async (data: ILoginForm) => {
    try {
      const res = await request<ILoginResponse>("/api/auth/login", "POST", data);
      localStorage.setItem("token", res.token);
      navigate("/users");
    } catch (e) {
      if (e instanceof HttpError) {
        console.log(e.message);
      }
    }
  };

  return (
    <Container className="min-vh-100 d-flex align-items-center py-5">
      <Card className="w-100 mx-auto border-0 shadow-lg" style={{ maxWidth: 420 }}>
        <Card.Body className="p-4">
          <h2 className="fw-semibold mb-2">Welcome back</h2>
          <p className="text-secondary mb-4">
            Sign in to continue to Users Panel
          </p>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form className="d-flex flex-column align-items-center" onSubmit={handleSubmit(onSubmit)}>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>E-mail</Form.Label>
              <Form.Control className="py-2"  type="email" {...register("email", {
                required: "E-mail is required",
                pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid e-mail" },
              })} isInvalid={!!errors.email} required />
              {errors.email && <p className="text-danger small mt-1 mb-0">{errors.email.message}</p>}
            </Form.Group>
            <Form.Group className="mb-4" controlId="password">
              <Form.Label>Password</Form.Label>
              <Form.Control className="py-2" type="password" {...register("password", {required: "Password is required"})} isInvalid={!!errors.password} required />
              {errors.password && <p className="text-danger small mt-1 mb-0">{errors.password.message}</p>}
            </Form.Group>
            {errors.password && <p className="text-danger small mt-1 mb-0">{errors.password.message}</p>}
            {loading ? (
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            ): <Button type="submit" className="w-100 py-2 " disabled={isSubmitting}>Sign in</Button>}
          </Form>
          <p className="text-secondary text-center mt-4 mb-0">
            Don't have an account? <Link to="/register">Sign up</Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Login;