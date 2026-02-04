import jwt from 'jsonwebtoken';

export function getDataFromToken(request) {
  try {
    const token = request.cookies.get('token')?.value || '';
    if (!token) return null;
    
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    return decodedToken;
  } catch (error) {
    return null;
  }
}
