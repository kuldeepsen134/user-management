export const handleError = (res, error, status) => {

  return res.status(status).send({
    error: true,
    message: error?.message ? error?.message : error,
    status: status
  })

}


export const handleResponse = (res, data, status, message) => {

  return res.status(status).send({
    data: data,
    message: message,
    error: false,
    status: status
  })

}