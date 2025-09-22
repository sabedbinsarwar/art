// types.ts
export type Artist = {
  id: string;
  username: string;
  email: string;
  bio?: string | null;
};

export type CreateArtistDto = {
  username: string;
  password: string;
  email: string;
  bio?: string;
};

export type UpdateArtistDto = Partial<Omit<CreateArtistDto, 'password'>> & {
  password?: string;
};
