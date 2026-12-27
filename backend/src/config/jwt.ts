import "dotenv/config"

const secret = process.env.JWT_SECRET;
const expiresIn = Number(process.env.JWT_EXPIRES_IN);

if(!secret){
    throw new Error("JWT_SECRET is not configured");
}

if(!Number.isInteger(expiresIn) || expiresIn <= 0){
    throw new Error("JWT token expire's time is not a valid value");
}

const jwtConfig = {secret, expiresIn}

export default jwtConfig