// to store constants
enum ServerResponseStatus {
  Success = 200,
  Error = "Error",
}

console.log(ServerResponseStatus);

interface ServerResponse {
  result: ServerResponseStatus;
  data: string[];
}

function getServerResponse(): ServerResponse {
  return {
    result: ServerResponseStatus.Success,
    data: ["Data 1", "Data 2", "Data 3"],
  };
}

const response: ServerResponse = getServerResponse();
console.log(response);
