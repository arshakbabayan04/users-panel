import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import { HttpError, useHttp } from "../../hooks/http.hook";
import type { ILoginForm, ILoginResponse } from "../../types/auth.types";

const Login = () => {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<ILoginForm>();
  const { request, error } = useHttp();
  console.log("LOGIN RENDER", error);
  const navigate = useNavigate();
  const message = useLocation().state?.message; // Note: почему сюда перекинули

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
      <Card className="w-100 mx-auto shadow-sm" style={{ maxWidth: 380 }}>
        <Card.Body className="p-4">
          <h2 className="h4 mb-4">Sign in</h2>
          {message && !error && <Alert variant="warning">{message}</Alert>}
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Form.Control className="mb-3" type="email" placeholder="E-mail" required {...register("email")} />
            <Form.Control className="mb-3" type="password" placeholder="Password" required {...register("password")} />
            <Button type="submit" className="w-100" disabled={isSubmitting}>Sign in</Button>
          </Form>
          <p className="mt-3">No account? <Link to="/register">Sign up</Link></p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Login;