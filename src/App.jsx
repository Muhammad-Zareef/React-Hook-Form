import { useForm } from "react-hook-form"
import './App.css'

function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit(data) {
    // API call ko simulate krte hai
    await new Promise((resolve) => setTimeout(resolve, 5000));
    console.log("Submitting the form", data);
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>First Name: </label>
        <input
          className={errors.firstName ? 'input-error' : ""}
          {...register('firstName', {
            required: true,
            minLength: {value: 3, message: 'Min Length atleast 3'},
            maxLength: {value: 6, message: 'Max Length atmost 6'}
          })} />
          {errors.firstName && <p className="error-msg">{errors.firstName.message}</p>}
      </div>
      <br />
      <div>
        <label>Middle Name: </label>
        <input
          className={errors.middleName ? 'input-error' : ""}
          {...register('middleName')} 
        />
      </div>
      <br />
      <div>
        <label>Last Name: </label>
        <input 
          className={errors.lastName ? 'input-error' : ""}
          {...register('lastName', {
          pattern: {
            value: /^[A-Za-z]+$/i,
            message: "Last Name is not as per the the rules"
          }
        })} />
        {errors.lastName && <p className="error-msg">{errors.lastName.message}</p>}
      </div>
      <br />
      <input type='Submit' disabled={isSubmitting} value={isSubmitting ? "Submitting" : "Submit"} readOnly />
    </form>
  )
}

export default App
