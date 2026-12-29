


export  type ApiResponse<T> = {
    data: T
    errorList: string[],
    message: string;
    status: number;
}