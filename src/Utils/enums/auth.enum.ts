export enum GenderEnum {
    MALE = "male",
    FEMALE = "female",
}

export enum RoleEnum {
    USER = "user",
    ADMIN = "admin",
}

export enum ProviderEnum {
    SYSTEM = "system",
    GOOGLE = "google",
    FACEBOOK = "facebook",
    GITHUB = "github",
}    

export enum SignatureEnum {
    USER = 0,
    ADMIN = 1,
}

export enum TokenTypeEnum {
    ACCESS = "access",
    REFRESH = "refresh",
}
export enum LogoutEnum {
    LOGOUT = "LOGOUT",
    LOGOUT_FROM_ALL = "LOGOUT_FROM_ALL"
}

export enum AvailabilityEnum {
    PUBLIC,
    FRIENDS,
    ONLY_ME,
    CUSTOM
}