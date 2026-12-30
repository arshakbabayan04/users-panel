import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { useHttp } from "../../hooks/http.hook";
import type { IRegisterForm } from "../../types/auth.types";
import { useState } from "react";

type TRegisterRes = {
  message: string;
  user: object;
}

const Register = () => {
  const {handleSubmit, register, formState: {errors, isSubmitting}} = useForm<IRegisterForm>();
  const {request, error} = useHttp();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const onSubmit = async (data: IRegisterForm) => {
    const res: TRegisterRes = await request("/api/auth/register", "POST", data);
    setSuccessMessage(res.message);
  }

  return ( 
    <Container className="min-vh-100 d-flex align-items-center py-5">
      <Card className="w-100 mx-auto shadow-lg border-0" style={{ maxWidth: 420 }}>
        <Card.Body className="p-4">
          <h2 className="fw-semibold mb-2">Create an account</h2>
          <p className="text-secondary mb-4">
            Register to access the Users Panel
          </p>
          {successMessage && (
            <Alert variant="success">{successMessage}</Alert>
          )}
          {error && <Alert variant="danger">{error}</Alert>}
          <Form noValidate onSubmit={handleSubmit(onSubmit)}>
            <Form.Group className="mb-3" controlId="name">
              <Form.Label>Name</Form.Label>
              <Form.Control className="py-2" {...register("name", {required: "Name is required"})} isInvalid={!!errors.name} required />
              {errors.name && <p className="text-danger small mt-1 mb-0">{errors.name.message}</p>}
            </Form.Group>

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

            <Button
              type="submit"
              className="w-100 py-2 fw-medium"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating account..." : "Create account"}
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