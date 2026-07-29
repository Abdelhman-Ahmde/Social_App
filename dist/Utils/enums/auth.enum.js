"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AvailabilityEnum = exports.LogoutEnum = exports.TokenTypeEnum = exports.SignatureEnum = exports.ProviderEnum = exports.RoleEnum = exports.GenderEnum = void 0;
var GenderEnum;
(function (GenderEnum) {
    GenderEnum["MALE"] = "male";
    GenderEnum["FEMALE"] = "female";
})(GenderEnum || (exports.GenderEnum = GenderEnum = {}));
var RoleEnum;
(function (RoleEnum) {
    RoleEnum["USER"] = "user";
    RoleEnum["ADMIN"] = "admin";
})(RoleEnum || (exports.RoleEnum = RoleEnum = {}));
var ProviderEnum;
(function (ProviderEnum) {
    ProviderEnum["SYSTEM"] = "system";
    ProviderEnum["GOOGLE"] = "google";
    ProviderEnum["FACEBOOK"] = "facebook";
    ProviderEnum["GITHUB"] = "github";
})(ProviderEnum || (exports.ProviderEnum = ProviderEnum = {}));
var SignatureEnum;
(function (SignatureEnum) {
    SignatureEnum[SignatureEnum["USER"] = 0] = "USER";
    SignatureEnum[SignatureEnum["ADMIN"] = 1] = "ADMIN";
})(SignatureEnum || (exports.SignatureEnum = SignatureEnum = {}));
var TokenTypeEnum;
(function (TokenTypeEnum) {
    TokenTypeEnum["ACCESS"] = "access";
    TokenTypeEnum["REFRESH"] = "refresh";
})(TokenTypeEnum || (exports.TokenTypeEnum = TokenTypeEnum = {}));
var LogoutEnum;
(function (LogoutEnum) {
    LogoutEnum["LOGOUT"] = "LOGOUT";
    LogoutEnum["LOGOUT_FROM_ALL"] = "LOGOUT_FROM_ALL";
})(LogoutEnum || (exports.LogoutEnum = LogoutEnum = {}));
var AvailabilityEnum;
(function (AvailabilityEnum) {
    AvailabilityEnum[AvailabilityEnum["PUBLIC"] = 0] = "PUBLIC";
    AvailabilityEnum[AvailabilityEnum["FRIENDS"] = 1] = "FRIENDS";
    AvailabilityEnum[AvailabilityEnum["ONLY_ME"] = 2] = "ONLY_ME";
    AvailabilityEnum[AvailabilityEnum["CUSTOM"] = 3] = "CUSTOM";
})(AvailabilityEnum || (exports.AvailabilityEnum = AvailabilityEnum = {}));
