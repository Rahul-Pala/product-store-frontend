import { useForm } from "react-hook-form";

function FormPractice() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm({
    defaultValues: {
      name: "Rahul",
      email: "rahul@example.com",
      phone: "",
      address: "",
      age: 30,
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  const onSubmit = (data) => {
    alert("Form submitted successfully!");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Form Practice</h2>

      <div>
        <label>Name</label>

        <input
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 3,
              message: "Minimum 3 characters required",
            },
            maxLength: {
              value: 50,
              message: "Maximum 50 characters allowed",
            },
          })}
        />

        {errors.name && <p>{errors.name.message}</p>}
      </div>

      <div>
        <label>Email</label>

        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address",
            },
          })}
        />

        {errors.email && <p>{errors.email.message}</p>}
      </div>

      <div>
        <label>Phone</label>

        <input
          type="tel"
          {...register("phone", {
            required: "Phone number is required",
          })}
        />

        {errors.phone && <p>{errors.phone.message}</p>}
      </div>

      <div>
        <label>Address</label>

        <input
          {...register("address", {
            required: "Address is required",
          })}
        />

        {errors.address && <p>{errors.address.message}</p>}
      </div>

      <div>
        <label>Age</label>

        <input
          type="number"
          {...register("age", {
            valueAsNumber: true,
            required: "Age is required",
            min: {
              value: 18,
              message: "Minimum age is 18",
            },
            max: {
              value: 100,
              message: "Maximum age is 100",
            },
          })}
        />

        {errors.age && <p>{errors.age.message}</p>}
      </div>

      <div>
        <label>Password</label>

        <input
          type="password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Minimum 8 characters required",
            },
            maxLength: {
              value: 50,
              message: "Maximum 50 characters allowed",
            },
          })}
        />

        {errors.password && <p>{errors.password.message}</p>}
      </div>

      <div>
        <label>Confirm Password</label>

        <input
          type="password"
          {...register("confirmPassword", {
            required: "Please confirm your password",
            validate: (value) => {
              if (value !== password) {
                return "Passwords do not match";
              }

              return true;
            },
          })}
        />

        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
      </div>

      <button type="submit">Submit</button>

      <button type="button" onClick={() => reset()}>
        Reset Form
      </button>
    </form>
  );
}

export default FormPractice;
