// contract-config.js

const contractAddress = "0x66Ba1414Dfbf1f5a1fde11E44C00DCd7f35A04ff";

const contractABI =
    // paste your ABI JSON array here
    [
        {
            "inputs": [],
            "stateMutability": "nonpayable",
            "type": "constructor"
        },
        {
            "anonymous": false,
            "inputs": [
                {
                    "indexed": false,
                    "internalType": "uint256",
                    "name": "id",
                    "type": "uint256"
                },
                {
                    "indexed": false,
                    "internalType": "address",
                    "name": "owner",
                    "type": "address"
                }
            ],
            "name": "LandForSale",
            "type": "event"
        },
        {
            "anonymous": false,
            "inputs": [
                {
                    "indexed": false,
                    "internalType": "uint256",
                    "name": "id",
                    "type": "uint256"
                },
                {
                    "indexed": false,
                    "internalType": "address",
                    "name": "owner",
                    "type": "address"
                },
                {
                    "indexed": false,
                    "internalType": "string",
                    "name": "plotNumber",
                    "type": "string"
                },
                {
                    "indexed": false,
                    "internalType": "string",
                    "name": "area",
                    "type": "string"
                },
                {
                    "indexed": false,
                    "internalType": "string",
                    "name": "district",
                    "type": "string"
                },
                {
                    "indexed": false,
                    "internalType": "string",
                    "name": "city",
                    "type": "string"
                },
                {
                    "indexed": false,
                    "internalType": "string",
                    "name": "state",
                    "type": "string"
                },
                {
                    "indexed": false,
                    "internalType": "uint256",
                    "name": "areaSqYd",
                    "type": "uint256"
                }
            ],
            "name": "LandRegistered",
            "type": "event"
        },
        {
            "anonymous": false,
            "inputs": [
                {
                    "indexed": false,
                    "internalType": "uint256",
                    "name": "id",
                    "type": "uint256"
                },
                {
                    "indexed": false,
                    "internalType": "address",
                    "name": "from",
                    "type": "address"
                },
                {
                    "indexed": false,
                    "internalType": "address",
                    "name": "to",
                    "type": "address"
                }
            ],
            "name": "LandTransferred",
            "type": "event"
        },
        {
            "anonymous": false,
            "inputs": [
                {
                    "indexed": false,
                    "internalType": "uint256",
                    "name": "id",
                    "type": "uint256"
                },
                {
                    "indexed": false,
                    "internalType": "address",
                    "name": "newOwner",
                    "type": "address"
                }
            ],
            "name": "TransferApproved",
            "type": "event"
        },
        {
            "anonymous": false,
            "inputs": [
                {
                    "indexed": false,
                    "internalType": "uint256",
                    "name": "id",
                    "type": "uint256"
                },
                {
                    "indexed": false,
                    "internalType": "address",
                    "name": "requester",
                    "type": "address"
                }
            ],
            "name": "TransferDenied",
            "type": "event"
        },
        {
            "anonymous": false,
            "inputs": [
                {
                    "indexed": false,
                    "internalType": "uint256",
                    "name": "id",
                    "type": "uint256"
                },
                {
                    "indexed": false,
                    "internalType": "address",
                    "name": "requester",
                    "type": "address"
                }
            ],
            "name": "TransferRequested",
            "type": "event"
        },
        {
            "inputs": [],
            "name": "landCount",
            "outputs": [
                {
                    "internalType": "uint256",
                    "name": "",
                    "type": "uint256"
                }
            ],
            "stateMutability": "view",
            "type": "function",
            "constant": true
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "",
                    "type": "uint256"
                },
                {
                    "internalType": "uint256",
                    "name": "",
                    "type": "uint256"
                }
            ],
            "name": "landOwnershipHistory",
            "outputs": [
                {
                    "internalType": "address",
                    "name": "owner",
                    "type": "address"
                },
                {
                    "internalType": "uint256",
                    "name": "timestamp",
                    "type": "uint256"
                }
            ],
            "stateMutability": "view",
            "type": "function",
            "constant": true
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "",
                    "type": "uint256"
                }
            ],
            "name": "lands",
            "outputs": [
                {
                    "internalType": "uint256",
                    "name": "id",
                    "type": "uint256"
                },
                {
                    "internalType": "string",
                    "name": "plotNumber",
                    "type": "string"
                },
                {
                    "internalType": "string",
                    "name": "area",
                    "type": "string"
                },
                {
                    "internalType": "string",
                    "name": "district",
                    "type": "string"
                },
                {
                    "internalType": "string",
                    "name": "city",
                    "type": "string"
                },
                {
                    "internalType": "string",
                    "name": "state",
                    "type": "string"
                },
                {
                    "internalType": "uint256",
                    "name": "areaSqYd",
                    "type": "uint256"
                },
                {
                    "internalType": "address",
                    "name": "owner",
                    "type": "address"
                },
                {
                    "internalType": "bool",
                    "name": "isForSale",
                    "type": "bool"
                },
                {
                    "internalType": "address",
                    "name": "transferRequest",
                    "type": "address"
                }
            ],
            "stateMutability": "view",
            "type": "function",
            "constant": true
        },
        {
            "inputs": [
                {
                    "internalType": "address",
                    "name": "",
                    "type": "address"
                },
                {
                    "internalType": "uint256",
                    "name": "",
                    "type": "uint256"
                }
            ],
            "name": "ownerLands",
            "outputs": [
                {
                    "internalType": "uint256",
                    "name": "",
                    "type": "uint256"
                }
            ],
            "stateMutability": "view",
            "type": "function",
            "constant": true
        },
        {
            "inputs": [
                {
                    "internalType": "string",
                    "name": "_plotNumber",
                    "type": "string"
                },
                {
                    "internalType": "string",
                    "name": "_area",
                    "type": "string"
                },
                {
                    "internalType": "string",
                    "name": "_district",
                    "type": "string"
                },
                {
                    "internalType": "string",
                    "name": "_city",
                    "type": "string"
                },
                {
                    "internalType": "string",
                    "name": "_state",
                    "type": "string"
                },
                {
                    "internalType": "uint256",
                    "name": "_areaSqYd",
                    "type": "uint256"
                }
            ],
            "name": "registerLand",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "_landId",
                    "type": "uint256"
                }
            ],
            "name": "putLandForSale",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "_landId",
                    "type": "uint256"
                }
            ],
            "name": "requestTransfer",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "_landId",
                    "type": "uint256"
                }
            ],
            "name": "approveTransfer",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "_landId",
                    "type": "uint256"
                }
            ],
            "name": "denyTransfer",
            "outputs": [],
            "stateMutability": "nonpayable",
            "type": "function"
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "_landId",
                    "type": "uint256"
                }
            ],
            "name": "verifyLand",
            "outputs": [
                {
                    "internalType": "string",
                    "name": "plotNumber",
                    "type": "string"
                },
                {
                    "internalType": "string",
                    "name": "area",
                    "type": "string"
                },
                {
                    "internalType": "string",
                    "name": "district",
                    "type": "string"
                },
                {
                    "internalType": "string",
                    "name": "city",
                    "type": "string"
                },
                {
                    "internalType": "string",
                    "name": "state",
                    "type": "string"
                },
                {
                    "internalType": "uint256",
                    "name": "areaSqYd",
                    "type": "uint256"
                },
                {
                    "internalType": "address",
                    "name": "owner",
                    "type": "address"
                }
            ],
            "stateMutability": "view",
            "type": "function",
            "constant": true
        },
        {
            "inputs": [
                {
                    "internalType": "address",
                    "name": "_owner",
                    "type": "address"
                }
            ],
            "name": "getLandsByOwner",
            "outputs": [
                {
                    "internalType": "uint256[]",
                    "name": "",
                    "type": "uint256[]"
                }
            ],
            "stateMutability": "view",
            "type": "function",
            "constant": true
        },
        {
            "inputs": [
                {
                    "internalType": "address",
                    "name": "_owner",
                    "type": "address"
                }
            ],
            "name": "getPendingTransferRequests",
            "outputs": [
                {
                    "internalType": "uint256[]",
                    "name": "",
                    "type": "uint256[]"
                }
            ],
            "stateMutability": "view",
            "type": "function",
            "constant": true
        },
        {
            "inputs": [],
            "name": "getAllLands",
            "outputs": [
                {
                    "components": [
                        {
                            "internalType": "uint256",
                            "name": "id",
                            "type": "uint256"
                        },
                        {
                            "internalType": "string",
                            "name": "plotNumber",
                            "type": "string"
                        },
                        {
                            "internalType": "string",
                            "name": "area",
                            "type": "string"
                        },
                        {
                            "internalType": "string",
                            "name": "district",
                            "type": "string"
                        },
                        {
                            "internalType": "string",
                            "name": "city",
                            "type": "string"
                        },
                        {
                            "internalType": "string",
                            "name": "state",
                            "type": "string"
                        },
                        {
                            "internalType": "uint256",
                            "name": "areaSqYd",
                            "type": "uint256"
                        },
                        {
                            "internalType": "address",
                            "name": "owner",
                            "type": "address"
                        },
                        {
                            "internalType": "bool",
                            "name": "isForSale",
                            "type": "bool"
                        },
                        {
                            "internalType": "address",
                            "name": "transferRequest",
                            "type": "address"
                        }
                    ],
                    "internalType": "struct LandRegistry.Land[]",
                    "name": "",
                    "type": "tuple[]"
                }
            ],
            "stateMutability": "view",
            "type": "function",
            "constant": true
        },
        {
            "inputs": [
                {
                    "internalType": "uint256",
                    "name": "_landId",
                    "type": "uint256"
                }
            ],
            "name": "getPastOwnershipDetails",
            "outputs": [
                {
                    "components": [
                        {
                            "internalType": "address",
                            "name": "owner",
                            "type": "address"
                        },
                        {
                            "internalType": "uint256",
                            "name": "timestamp",
                            "type": "uint256"
                        }
                    ],
                    "internalType": "struct LandRegistry.OwnershipHistory[]",
                    "name": "",
                    "type": "tuple[]"
                }
            ],
            "stateMutability": "view",
            "type": "function",
            "constant": true
        }
    ]
    ;

// Make available globally
export { contractAddress, contractABI };
