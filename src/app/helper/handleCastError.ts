import mongoose from "mongoose";
import { TGenericResponse } from "../intefaces/error.types";


// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const handleCastError = (err: mongoose.Error.CastError) : TGenericResponse => {
  return {
    statusCode: 400,
    message: "Invalid mongodb Object Id. Please provide valid object id",
  };
};