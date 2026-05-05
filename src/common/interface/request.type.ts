import { JWTPayloadDTO } from 'src/modules/auth/dto/jwt-payload.dto';

export default interface IRequest extends Request {
  user: JWTPayloadDTO;
}
