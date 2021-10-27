import express, { Request, Response, NextFunction } from 'express';

interface UserDetails {
    firstName: string;
    lastName: string;
    title: string;
    email: string;
  };
  
const getUserDetails = (request: Request, response: Response, next: NextFunction) => {
    let userDetails = {      
        firstName: "Robert",
        lastName: "Forster",
        title: "Mr",
        email: "robert.forster@somwhere.com"
      } as UserDetails;
  
    response.status(200).json(userDetails);
  };
  

  export default getUserDetails;