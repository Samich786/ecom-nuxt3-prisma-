export type appError = {
    message: string;
    statusCode: number;
    statusMessage: string;
    data: undefined
}

export type Session = {
  user: {
    id: string;
    email: string;
    name?: string;
    role: 'ADMIN' | 'USER';
  };
};
