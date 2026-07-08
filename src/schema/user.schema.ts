interface createUserSchema  {
  id: string,
  email: string,
  password: string,
};
interface getUserSchema  {
  id: string,
  email: string,
  googleId          :String
  gmailAccessToken  :String?
  gmailRefreshToken :String?
  gmailTokenExpiry  :DateTime

  // LinkedIn OAuth
  linkedinId           :String   
  linkedinAccessToken  :String?
  linkedinRefreshToken :String?
  linkedinTokenExpiry  :DateTime?

};
