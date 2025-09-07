//The DTO (Data Transfer Object)
//First, a best practice: We create a class that defines the shape of the data we expect from the client. This allows NestJS to automatically validate incoming requests.

export class RegisterUserDto {
  name: string;
  email: string;
  password: string;
}
