/* eslint-disable @typescript-eslint/no-explicit-any */

import { TGenericResponse } from "../intefaces/error.types";


export const handleDuplicateError = (err: any) : TGenericResponse => {
  const matchedArray = err.message.match(/"([^"]*)"/);
  return {
    statusCode: 400,
    message: `${matchedArray[1]} already exist`,
  };
};