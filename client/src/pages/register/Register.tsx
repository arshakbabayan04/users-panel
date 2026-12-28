import { Button, Card, Container, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { useHttp } from "../../hooks/http.hook";
import type { IRegisterForm } from "../../types/auth.types";

const Register = () => {
  const {handleSubmit, register, formState: {errors, isSubmitting}} = useForm<IRegisterForm>();
  const {request, error} = useHttp();
  const navigate = useNavigate();

  const onSubmit = async (data: IRegisterForm) => {
    try {
      await request("/api/auth/register", "POST", data);
      navigate("/login");
    } catch {
      console.log(error);
    }
  }

  return ( 
    <Container className="min-vh-100 d-flex align-items-center py-5">
      <Card className="w-100 mx-auto shadow-sm" style={{ maxWidth: 380 }}>
        <Card.Body className="p-4">
          <h2 className="h4 mb-4">Sign up</h2>
          <Form noValidate onSubmit={handleSubmit(onSubmit)}>
            <Form.Group className="mb-3" controlId="name">
              <Form.Label>Name</Form.Label>
              <Form.Control {...register("name", {required: true})} isInvalid={!!errors.name} required />
              {errors.name && <p className="text-danger small mt-1 mb-0">{errors.name.message}</p>}
            </Form.Group>

            <Form.Group className="mb-3" controlId="email">
              <Form.Label>E-mail</Form.Label>
              <Form.Control type="email" {...register("email", {
                required: "E-mail is required",
                pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid e-mail" },
              })} isInvalid={!!errors.email} required />
              {errors.email && <p className="text-danger small mt-1 mb-0">{errors.email.message}</p>}
            </Form.Group>

            <Form.Group className="mb-4" controlId="password">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" {...register("password", {required: true})} isInvalid={!!errors.password} required />
              {errors.password && <p className="text-danger small mt-1 mb-0">{errors.password.message}</p>}
            </Form.Group>

            <Button type="submit" className="w-100" disabled={isSubmitting}>
              {isSubmitting ? "Signing up..." : "Sign up"}
            </Button>
          </Form>

          <div className="text-center text-secondary small mt-3">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
 
export default Register;