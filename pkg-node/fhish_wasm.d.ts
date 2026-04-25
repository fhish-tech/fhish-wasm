/* tslint:disable */
/* eslint-disable */

export class FhisBool {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    and(other: FhisBool): FhisBool;
    decrypt(client_key: FhisClientKey): boolean;
    static deserialize(buffer: Uint8Array): FhisBool;
    static encrypt(value: boolean, client_key: FhisClientKey): FhisBool;
    static encrypt_with_public_key(value: boolean, public_key: FhisCompactPublicKey): FhisBool;
    mux(then_: FhisBool, else_: FhisBool): FhisBool;
    not(): FhisBool;
    or(other: FhisBool): FhisBool;
    static safe_deserialize(buffer: Uint8Array, serialized_size_limit: bigint): FhisBool;
    safe_serialize(serialized_size_limit: bigint): Uint8Array;
    serialize(): Uint8Array;
    xor(other: FhisBool): FhisBool;
}

export class FhisClientKey {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    static deserialize(buffer: Uint8Array): FhisClientKey;
    static generate(config: FhisConfig): FhisClientKey;
    static safe_deserialize(buffer: Uint8Array, serialized_size_limit: bigint): FhisClientKey;
    safe_serialize(serialized_size_limit: bigint): Uint8Array;
    serialize(): Uint8Array;
}

export class FhisCompactPublicKey {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    static deserialize(buffer: Uint8Array): FhisCompactPublicKey;
    static new(client_key: FhisClientKey): FhisCompactPublicKey;
    serialize(): Uint8Array;
}

export class FhisCompressedServerKey {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    decompress(): FhisServerKey;
    static deserialize(buffer: Uint8Array): FhisCompressedServerKey;
    static new(client_key: FhisClientKey): FhisCompressedServerKey;
    serialize(): Uint8Array;
}

export class FhisConfig {
    free(): void;
    [Symbol.dispose](): void;
    constructor();
}

export class FhisPublicKey {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    static deserialize(buffer: Uint8Array): FhisPublicKey;
    static new(client_key: FhisClientKey): FhisPublicKey;
    serialize(): Uint8Array;
}

export class FhisServerKey {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    static deserialize(buffer: Uint8Array): FhisServerKey;
    static new(client_key: FhisClientKey): FhisServerKey;
    static safe_deserialize(buffer: Uint8Array, serialized_size_limit: bigint): FhisServerKey;
    safe_serialize(serialized_size_limit: bigint): Uint8Array;
    serialize(): Uint8Array;
}

export class FhisShortintClientKey {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    static deserialize(buffer: Uint8Array): FhisShortintClientKey;
    encrypt(value: number): FhisShortintUint2;
    static new(config: FhisShortintConfig): FhisShortintClientKey;
    serialize(): Uint8Array;
}

export class FhisShortintCompactCiphertextList {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    static deserialize(buffer: Uint8Array): FhisShortintCompactCiphertextList;
    expand(): FhisShortintUint2;
    serialize(): Uint8Array;
    size_bytes(): number;
}

export class FhisShortintCompactPublicKey {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    static deserialize(buffer: Uint8Array): FhisShortintCompactPublicKey;
    encrypt(value: number): FhisShortintCompactCiphertextList;
    static new(client_key: FhisShortintClientKey): FhisShortintCompactPublicKey;
    serialize(): Uint8Array;
    size_bytes(): number;
}

export class FhisShortintCompressedPublicKey {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    decompress(): FhisShortintCompactPublicKey;
    static deserialize(buffer: Uint8Array): FhisShortintCompressedPublicKey;
    static new(client_key: FhisShortintClientKey): FhisShortintCompressedPublicKey;
    serialize(): Uint8Array;
}

export class FhisShortintConfig {
    free(): void;
    [Symbol.dispose](): void;
    static carry_1(): FhisShortintConfig;
    static carry_2(): FhisShortintConfig;
    static carry_2_128bit(): FhisShortintConfig;
    static compact_pk(): FhisShortintConfig;
    static compact_pk_v1(): FhisShortintConfig;
    constructor();
    static pbs_ks_small(): FhisShortintConfig;
    static small(): FhisShortintConfig;
}

export class FhisShortintPublicKey {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    static deserialize(buffer: Uint8Array): FhisShortintPublicKey;
    encrypt(value: number): FhisShortintUint2;
    static new(client_key: FhisShortintClientKey): FhisShortintPublicKey;
    serialize(): Uint8Array;
}

export class FhisShortintServerKey {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    add(ct1: FhisShortintUint2, ct2: FhisShortintUint2): FhisShortintUint2;
    static deserialize(buffer: Uint8Array): FhisShortintServerKey;
    mul(ct1: FhisShortintUint2, ct2: FhisShortintUint2): FhisShortintUint2;
    static new(client_key: FhisShortintClientKey): FhisShortintServerKey;
    serialize(): Uint8Array;
    sub(ct1: FhisShortintUint2, ct2: FhisShortintUint2): FhisShortintUint2;
}

export class FhisShortintUint2 {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    decrypt(client_key: FhisShortintClientKey): number;
    decrypt_full(client_key: FhisShortintClientKey): bigint;
    static deserialize(buffer: Uint8Array): FhisShortintUint2;
    static encrypt(value: number, public_key: FhisShortintPublicKey): FhisShortintUint2;
    static encrypt_compact(value: number, compact_public_key: FhisShortintCompactPublicKey): FhisShortintCompactCiphertextList;
    serialize(): Uint8Array;
}

export class FhisUint32 {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    add(other: FhisUint32): FhisUint32;
    add_scalar(scalar: number): FhisUint32;
    bitand(other: FhisUint32): FhisUint32;
    bitnot(): FhisUint32;
    bitor(other: FhisUint32): FhisUint32;
    bitxor(other: FhisUint32): FhisUint32;
    decrypt(client_key: FhisClientKey): number;
    static deserialize(buffer: Uint8Array): FhisUint32;
    static encrypt(value: number, client_key: FhisClientKey): FhisUint32;
    static encrypt_trivial(value: number): FhisUint32;
    static encrypt_with_public_key(value: number, public_key: FhisCompactPublicKey): FhisUint32;
    eq(other: FhisUint32): FhisBool;
    ge(other: FhisUint32): FhisBool;
    gt(other: FhisUint32): FhisBool;
    le(other: FhisUint32): FhisBool;
    left_shift(shift: number): FhisUint32;
    lt(other: FhisUint32): FhisBool;
    max(other: FhisUint32): FhisUint32;
    min(other: FhisUint32): FhisUint32;
    mul(other: FhisUint32): FhisUint32;
    mul_scalar(scalar: number): FhisUint32;
    ne(other: FhisUint32): FhisBool;
    right_shift(shift: number): FhisUint32;
    static safe_deserialize(buffer: Uint8Array, serialized_size_limit: bigint): FhisUint32;
    safe_serialize(serialized_size_limit: bigint): Uint8Array;
    serialize(): Uint8Array;
    sub(other: FhisUint32): FhisUint32;
    sub_scalar(scalar: number): FhisUint32;
}

export class FhisUint64 {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    add(other: FhisUint64): FhisUint64;
    add_scalar(scalar: bigint): FhisUint64;
    bitand(other: FhisUint64): FhisUint64;
    bitor(other: FhisUint64): FhisUint64;
    bitxor(other: FhisUint64): FhisUint64;
    decrypt(client_key: FhisClientKey): bigint;
    static deserialize(buffer: Uint8Array): FhisUint64;
    static encrypt(value: bigint, client_key: FhisClientKey): FhisUint64;
    static encrypt_trivial(value: bigint): FhisUint64;
    static encrypt_with_public_key(value: bigint, public_key: FhisCompactPublicKey): FhisUint64;
    eq(other: FhisUint64): FhisBool;
    ge(other: FhisUint64): FhisBool;
    gt(other: FhisUint64): FhisBool;
    le(other: FhisUint64): FhisBool;
    lt(other: FhisUint64): FhisBool;
    max(other: FhisUint64): FhisUint64;
    min(other: FhisUint64): FhisUint64;
    mul(other: FhisUint64): FhisUint64;
    mul_scalar(scalar: bigint): FhisUint64;
    ne(other: FhisUint64): FhisBool;
    static safe_deserialize(buffer: Uint8Array, serialized_size_limit: bigint): FhisUint64;
    safe_serialize(serialized_size_limit: bigint): Uint8Array;
    serialize(): Uint8Array;
    sub(other: FhisUint64): FhisUint64;
    sub_scalar(scalar: bigint): FhisUint64;
}

export function init_panic_hook(): void;

export function main(): void;

export function set_server_key(server_key: FhisServerKey): void;
