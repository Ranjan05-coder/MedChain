// contracts/MedChain.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract MedChain {
    enum Role {None, Manufacturer, Distributor, Retailer, User}
    enum Status {None, AtManufacturer, AtDistributor, AtRetailer, Sold}

    struct Medicine {
        string name;
        string batchNo;
        address manufacturer;
        address distributor;
        address retailer;
        address user;
        Status status;
        string[] history;
    }

    mapping(uint => Medicine) public medicines;
    mapping(address => Role) public roles;
    uint public medCount;

    modifier onlyRole(Role _role) {
        require(roles[msg.sender] == _role, "Not authorized for this action");
        _;
    }

    constructor() {}

    function register(Role _role) public {
        roles[msg.sender] = _role;
    }

    function createMedicine(string memory _name, string memory _batchNo) public onlyRole(Role.Manufacturer) {
        Medicine storage m = medicines[medCount];
        m.name = _name;
        m.batchNo = _batchNo;
        m.manufacturer = msg.sender;
        m.status = Status.AtManufacturer;
        m.history.push("Manufactured");
        medCount++;
    }

    function shipToDistributor(uint _id, address _distributor) public onlyRole(Role.Manufacturer) {
        Medicine storage m = medicines[_id];
        require(m.status == Status.AtManufacturer, "Invalid status");
        require(roles[_distributor] == Role.Distributor, "Not a distributor");
        m.distributor = _distributor;
        m.status = Status.AtDistributor;
        m.history.push("Shipped to Distributor");
    }

    function buyFromManufacturer(uint _id) public onlyRole(Role.Distributor) {
        Medicine storage m = medicines[_id];
        require(m.status == Status.AtDistributor, "Not at Distributor yet");
        m.history.push("Bought by Distributor");
    }

    function shipToRetailer(uint _id, address _retailer) public onlyRole(Role.Distributor) {
        Medicine storage m = medicines[_id];
        require(roles[_retailer] == Role.Retailer, "Not a retailer");
        m.retailer = _retailer;
        m.status = Status.AtRetailer;
        m.history.push("Shipped to Retailer");
    }

    function buyFromDistributor(uint _id) public onlyRole(Role.Retailer) {
        Medicine storage m = medicines[_id];
        require(m.status == Status.AtRetailer, "Not at Retailer yet");
        m.history.push("Bought by Retailer");
    }

    function shipToUser(uint _id, address _user) public onlyRole(Role.Retailer) {
        Medicine storage m = medicines[_id];
        require(roles[_user] == Role.User, "Not a user");
        m.user = _user;
        m.status = Status.Sold;
        m.history.push("Shipped to Customer");
    }

    function buyFromRetailer(uint _id) public onlyRole(Role.User) {
        Medicine storage m = medicines[_id];
        require(m.status == Status.Sold, "Medicine not delivered");
        m.history.push("Bought by Customer");
    }

    function getMyRole() public view returns (Role) {
        return roles[msg.sender];
    }

    function getMedicine(uint _id) public view returns (
        string memory, string memory, address, address, address, address, Status
    ) {
        Medicine storage m = medicines[_id];
        return (
            m.name,
            m.batchNo,
            m.manufacturer,
            m.distributor,
            m.retailer,
            m.user,
            m.status
        );
    }

    function getHistory(uint _id) public view returns (string[] memory) {
        return medicines[_id].history;
    }
}

