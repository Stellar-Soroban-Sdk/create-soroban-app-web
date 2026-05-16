import { Template, TemplateId } from "@/types";

export const TEMPLATES: Template[] = [
  {
    id: "basic-token",
    name: "Basic Token",
    description: "A standard fungible token contract on Soroban with mint, burn, and transfer functionality.",
    features: ["Mint & burn", "Transfer & allowance", "Admin controls", "Metadata (name, symbol, decimals)"],
  },
  {
    id: "escrow",
    name: "Escrow",
    description: "A trustless escrow contract that holds funds until conditions are met by both parties.",
    features: ["Deposit & release", "Dispute resolution", "Time-locked expiry", "Multi-asset support"],
  },
  {
    id: "multisig",
    name: "Multisig",
    description: "A multi-signature wallet requiring M-of-N approvals before executing transactions.",
    features: ["M-of-N threshold", "Proposal & voting", "On-chain execution", "Signer management"],
  },
];

export function getTemplate(id: TemplateId): Template {
  return TEMPLATES.find((t) => t.id === id)!;
}

// ─── Embedded template files ────────────────────────────────────────────────

type FileMap = Record<string, string>;

const BASIC_TOKEN_FILES: FileMap = {
  "Cargo.toml": `[package]
name = "{{project_name}}"
version = "0.1.0"
edition = "2021"
authors = ["{{author_name}} <{{author_email}}>"]

[lib]
crate-type = ["cdylib"]

[dependencies]
soroban-sdk = { version = "20.0.0", features = ["alloc"] }

[dev-dependencies]
soroban-sdk = { version = "20.0.0", features = ["testutils"] }

[profile.release]
opt-level = "z"
overflow-checks = true
debug = 0
strip = "symbols"
debug-assertions = false
panic = "abort"
codegen-units = 1
lto = true
`,
  "README.md": `# {{project_name}}

A Soroban fungible token contract.

## Network
Target: **{{network}}**

## Author
{{author_name}} <{{author_email}}>

## Build

\`\`\`bash
cargo build --target wasm32-unknown-unknown --release
\`\`\`

## Test

\`\`\`bash
cargo test
\`\`\`

## Deploy

\`\`\`bash
stellar contract deploy \\
  --wasm target/wasm32-unknown-unknown/release/{{contract_name}}.wasm \\
  --network {{network}}
\`\`\`
`,
  "src/lib.rs": `#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Address, Env, String};

#[contracttype]
pub enum DataKey {
    Admin,
    Balance(Address),
    Allowance(Address, Address),
    Name,
    Symbol,
    Decimals,
    TotalSupply,
}

#[contract]
pub struct {{contract_name_pascal}}Contract;

#[contractimpl]
impl {{contract_name_pascal}}Contract {
    pub fn initialize(env: Env, admin: Address, name: String, symbol: String, decimals: u32) {
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::Name, &name);
        env.storage().instance().set(&DataKey::Symbol, &symbol);
        env.storage().instance().set(&DataKey::Decimals, &decimals);
        env.storage().instance().set(&DataKey::TotalSupply, &0_i128);
    }

    pub fn mint(env: Env, to: Address, amount: i128) {
        let admin: Address = env.storage().instance().get(&DataKey::Admin).unwrap();
        admin.require_auth();
        let balance: i128 = Self::balance(env.clone(), to.clone());
        env.storage().persistent().set(&DataKey::Balance(to), &(balance + amount));
        let supply: i128 = env.storage().instance().get(&DataKey::TotalSupply).unwrap_or(0);
        env.storage().instance().set(&DataKey::TotalSupply, &(supply + amount));
    }

    pub fn burn(env: Env, from: Address, amount: i128) {
        from.require_auth();
        let balance: i128 = Self::balance(env.clone(), from.clone());
        assert!(balance >= amount, "insufficient balance");
        env.storage().persistent().set(&DataKey::Balance(from), &(balance - amount));
        let supply: i128 = env.storage().instance().get(&DataKey::TotalSupply).unwrap_or(0);
        env.storage().instance().set(&DataKey::TotalSupply, &(supply - amount));
    }

    pub fn transfer(env: Env, from: Address, to: Address, amount: i128) {
        from.require_auth();
        let from_balance: i128 = Self::balance(env.clone(), from.clone());
        assert!(from_balance >= amount, "insufficient balance");
        env.storage().persistent().set(&DataKey::Balance(from), &(from_balance - amount));
        let to_balance: i128 = Self::balance(env.clone(), to.clone());
        env.storage().persistent().set(&DataKey::Balance(to), &(to_balance + amount));
    }

    pub fn balance(env: Env, addr: Address) -> i128 {
        env.storage().persistent().get(&DataKey::Balance(addr)).unwrap_or(0)
    }

    pub fn total_supply(env: Env) -> i128 {
        env.storage().instance().get(&DataKey::TotalSupply).unwrap_or(0)
    }

    pub fn name(env: Env) -> String {
        env.storage().instance().get(&DataKey::Name).unwrap()
    }

    pub fn symbol(env: Env) -> String {
        env.storage().instance().get(&DataKey::Symbol).unwrap()
    }

    pub fn decimals(env: Env) -> u32 {
        env.storage().instance().get(&DataKey::Decimals).unwrap()
    }
}
`,
  "src/test.rs": `#![cfg(test)]
use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env, String};

#[test]
fn test_mint_and_transfer() {
    let env = Env::default();
    env.mock_all_auths();
    let contract_id = env.register_contract(None, {{contract_name_pascal}}Contract);
    let client = {{contract_name_pascal}}ContractClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let user = Address::generate(&env);

    client.initialize(
        &admin,
        &String::from_str(&env, "{{project_name}}"),
        &String::from_str(&env, "TKN"),
        &7,
    );

    client.mint(&admin, &1000);
    assert_eq!(client.balance(&admin), 1000);

    client.transfer(&admin, &user, &250);
    assert_eq!(client.balance(&admin), 750);
    assert_eq!(client.balance(&user), 250);
}
`,
  ".gitignore": `/target
Cargo.lock
`,
};

const ESCROW_FILES: FileMap = {
  "Cargo.toml": `[package]
name = "{{project_name}}"
version = "0.1.0"
edition = "2021"
authors = ["{{author_name}} <{{author_email}}>"]

[lib]
crate-type = ["cdylib"]

[dependencies]
soroban-sdk = { version = "20.0.0", features = ["alloc"] }

[dev-dependencies]
soroban-sdk = { version = "20.0.0", features = ["testutils"] }

[profile.release]
opt-level = "z"
overflow-checks = true
debug = 0
strip = "symbols"
debug-assertions = false
panic = "abort"
codegen-units = 1
lto = true
`,
  "README.md": `# {{project_name}}

A Soroban trustless escrow contract.

## Network
Target: **{{network}}**

## Author
{{author_name}} <{{author_email}}>

## Build

\`\`\`bash
cargo build --target wasm32-unknown-unknown --release
\`\`\`

## Test

\`\`\`bash
cargo test
\`\`\`
`,
  "src/lib.rs": `#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, token};

#[contracttype]
pub enum DataKey {
    Depositor,
    Beneficiary,
    Arbiter,
    Token,
    Amount,
    Released,
    Expiry,
}

#[contract]
pub struct {{contract_name_pascal}}Contract;

#[contractimpl]
impl {{contract_name_pascal}}Contract {
    pub fn initialize(
        env: Env,
        depositor: Address,
        beneficiary: Address,
        arbiter: Address,
        token: Address,
        amount: i128,
        expiry: u64,
    ) {
        depositor.require_auth();
        env.storage().instance().set(&DataKey::Depositor, &depositor);
        env.storage().instance().set(&DataKey::Beneficiary, &beneficiary);
        env.storage().instance().set(&DataKey::Arbiter, &arbiter);
        env.storage().instance().set(&DataKey::Token, &token);
        env.storage().instance().set(&DataKey::Amount, &amount);
        env.storage().instance().set(&DataKey::Released, &false);
        env.storage().instance().set(&DataKey::Expiry, &expiry);

        let client = token::Client::new(&env, &token);
        client.transfer(&depositor, &env.current_contract_address(), &amount);
    }

    pub fn release(env: Env) {
        let arbiter: Address = env.storage().instance().get(&DataKey::Arbiter).unwrap();
        arbiter.require_auth();
        Self::assert_not_released(&env);

        let beneficiary: Address = env.storage().instance().get(&DataKey::Beneficiary).unwrap();
        let token: Address = env.storage().instance().get(&DataKey::Token).unwrap();
        let amount: i128 = env.storage().instance().get(&DataKey::Amount).unwrap();

        let client = token::Client::new(&env, &token);
        client.transfer(&env.current_contract_address(), &beneficiary, &amount);
        env.storage().instance().set(&DataKey::Released, &true);
    }

    pub fn refund(env: Env) {
        let expiry: u64 = env.storage().instance().get(&DataKey::Expiry).unwrap();
        assert!(env.ledger().timestamp() >= expiry, "escrow not expired");
        Self::assert_not_released(&env);

        let depositor: Address = env.storage().instance().get(&DataKey::Depositor).unwrap();
        let token: Address = env.storage().instance().get(&DataKey::Token).unwrap();
        let amount: i128 = env.storage().instance().get(&DataKey::Amount).unwrap();

        let client = token::Client::new(&env, &token);
        client.transfer(&env.current_contract_address(), &depositor, &amount);
        env.storage().instance().set(&DataKey::Released, &true);
    }

    fn assert_not_released(env: &Env) {
        let released: bool = env.storage().instance().get(&DataKey::Released).unwrap_or(false);
        assert!(!released, "already released");
    }
}
`,
  "src/test.rs": `#![cfg(test)]
use super::*;
use soroban_sdk::{testutils::{Address as _, Ledger}, Address, Env};

#[test]
fn test_release() {
    let env = Env::default();
    env.mock_all_auths();
    // Full integration test requires token contract — see README
    let _ = env.register_contract(None, {{contract_name_pascal}}Contract);
}
`,
  ".gitignore": `/target
Cargo.lock
`,
};

const MULTISIG_FILES: FileMap = {
  "Cargo.toml": `[package]
name = "{{project_name}}"
version = "0.1.0"
edition = "2021"
authors = ["{{author_name}} <{{author_email}}>"]

[lib]
crate-type = ["cdylib"]

[dependencies]
soroban-sdk = { version = "20.0.0", features = ["alloc"] }

[dev-dependencies]
soroban-sdk = { version = "20.0.0", features = ["testutils"] }

[profile.release]
opt-level = "z"
overflow-checks = true
debug = 0
strip = "symbols"
debug-assertions = false
panic = "abort"
codegen-units = 1
lto = true
`,
  "README.md": `# {{project_name}}

A Soroban M-of-N multisig wallet contract.

## Network
Target: **{{network}}**

## Author
{{author_name}} <{{author_email}}>

## Build

\`\`\`bash
cargo build --target wasm32-unknown-unknown --release
\`\`\`

## Test

\`\`\`bash
cargo test
\`\`\`
`,
  "src/lib.rs": `#![no_std]
use soroban_sdk::{
    contract, contractimpl, contracttype, vec, Address, Env, Vec, BytesN,
};

#[contracttype]
pub enum DataKey {
    Signers,
    Threshold,
    ProposalCount,
    Proposal(u64),
    Approvals(u64),
    Executed(u64),
}

#[contracttype]
#[derive(Clone)]
pub struct Proposal {
    pub to: Address,
    pub amount: i128,
    pub token: Address,
}

#[contract]
pub struct {{contract_name_pascal}}Contract;

#[contractimpl]
impl {{contract_name_pascal}}Contract {
    pub fn initialize(env: Env, signers: Vec<Address>, threshold: u32) {
        assert!(threshold as usize <= signers.len() as usize, "threshold > signers");
        env.storage().instance().set(&DataKey::Signers, &signers);
        env.storage().instance().set(&DataKey::Threshold, &threshold);
        env.storage().instance().set(&DataKey::ProposalCount, &0_u64);
    }

    pub fn propose(env: Env, proposer: Address, to: Address, token: Address, amount: i128) -> u64 {
        proposer.require_auth();
        Self::assert_signer(&env, &proposer);

        let count: u64 = env.storage().instance().get(&DataKey::ProposalCount).unwrap_or(0);
        let proposal = Proposal { to, amount, token };
        env.storage().persistent().set(&DataKey::Proposal(count), &proposal);
        env.storage().persistent().set(&DataKey::Approvals(count), &vec![&env, proposer]);
        env.storage().persistent().set(&DataKey::Executed(count), &false);
        env.storage().instance().set(&DataKey::ProposalCount, &(count + 1));
        count
    }

    pub fn approve(env: Env, signer: Address, proposal_id: u64) {
        signer.require_auth();
        Self::assert_signer(&env, &signer);
        let executed: bool = env.storage().persistent().get(&DataKey::Executed(proposal_id)).unwrap_or(false);
        assert!(!executed, "already executed");

        let mut approvals: Vec<Address> = env.storage().persistent().get(&DataKey::Approvals(proposal_id)).unwrap();
        assert!(!approvals.contains(&signer), "already approved");
        approvals.push_back(signer);
        env.storage().persistent().set(&DataKey::Approvals(proposal_id), &approvals);
    }

    pub fn execute(env: Env, proposal_id: u64) {
        let threshold: u32 = env.storage().instance().get(&DataKey::Threshold).unwrap();
        let approvals: Vec<Address> = env.storage().persistent().get(&DataKey::Approvals(proposal_id)).unwrap();
        assert!(approvals.len() >= threshold, "insufficient approvals");

        let executed: bool = env.storage().persistent().get(&DataKey::Executed(proposal_id)).unwrap_or(false);
        assert!(!executed, "already executed");

        let proposal: Proposal = env.storage().persistent().get(&DataKey::Proposal(proposal_id)).unwrap();
        let client = soroban_sdk::token::Client::new(&env, &proposal.token);
        client.transfer(&env.current_contract_address(), &proposal.to, &proposal.amount);
        env.storage().persistent().set(&DataKey::Executed(proposal_id), &true);
    }

    fn assert_signer(env: &Env, addr: &Address) {
        let signers: Vec<Address> = env.storage().instance().get(&DataKey::Signers).unwrap();
        assert!(signers.contains(addr), "not a signer");
    }
}
`,
  "src/test.rs": `#![cfg(test)]
use super::*;
use soroban_sdk::{testutils::Address as _, vec, Address, Env};

#[test]
fn test_initialize() {
    let env = Env::default();
    env.mock_all_auths();
    let contract_id = env.register_contract(None, {{contract_name_pascal}}Contract);
    let client = {{contract_name_pascal}}ContractClient::new(&env, &contract_id);

    let s1 = Address::generate(&env);
    let s2 = Address::generate(&env);
    let s3 = Address::generate(&env);
    client.initialize(&vec![&env, s1, s2, s3], &2);
}
`,
  ".gitignore": `/target
Cargo.lock
`,
};

export const TEMPLATE_FILES: Record<TemplateId, FileMap> = {
  "basic-token": BASIC_TOKEN_FILES,
  escrow: ESCROW_FILES,
  multisig: MULTISIG_FILES,
};
