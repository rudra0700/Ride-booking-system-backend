/* eslint-disable @typescript-eslint/no-explicit-any */

import { TErrorSources, TGenericResponse } from "../intefaces/error.types";


export const handleZodError = (err : any): TGenericResponse => {
  const errorSources : TErrorSources[] = [];
    err.issues.forEach((issue: any) =>
      errorSources.push({
        // path:  issue.path[issue.path.length - 1],
        path: issue.path.length > 1 && issue.path.reverse(),
        message: issue.message,
      })
    );
    return {
      statusCode: 400,
      message : "Zod error",
      errorSources
    }
}