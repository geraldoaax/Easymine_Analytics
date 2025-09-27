import { formatMessage as internalFormatMessage } from 'umi';
// import { FormatXMLElementFn, PrimitiveType, Options } from 'intl-messageformat';
// import { MessageDescriptor } from "react-intl";

/**
 * @typedef {import("intl-messageformat").PrimitiveType} PrimitiveType
 * @typedef {import("intl-messageformat").Options} Options
 * @typedef {import("intl-messageformat").FormatXMLElementFn<string, string>} FormatXMLElementFn
 * @typedef {import("react-intl").MessageDescriptor} MessageDescriptor
 */

/** 
* 
* @type {(descriptor: MessageDescriptor, values?: Record<string, PrimitiveType | FormatXMLElementFn<string, string>>, opts?: Options) => string}
* 
*/
export const formatMessage = internalFormatMessage;