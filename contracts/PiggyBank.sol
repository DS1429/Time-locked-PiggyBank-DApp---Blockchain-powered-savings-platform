// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract PiggyBank {
    struct PiggyBankData {
        uint256 id;
        string name;
        uint256 targetAmount;
        uint256 currentAmount;
        uint256 lockUntil;
        bool isLocked;
        address owner;
        bool exists;
    }

    struct Transaction {
        uint256 id;
        uint256 piggyBankId;
        uint256 amount;
        bool isDeposit;
        uint256 timestamp;
        string description;
    }

    mapping(uint256 => PiggyBankData) public piggyBanks;
    mapping(uint256 => Transaction) public transactions;
    mapping(address => uint256[]) public userPiggyBanks;
    
    uint256 public nextPiggyBankId = 1;
    uint256 public nextTransactionId = 1;
    
    event PiggyBankCreated(uint256 indexed id, address indexed owner, string name, uint256 targetAmount, uint256 lockUntil);
    event Deposit(uint256 indexed piggyBankId, uint256 amount, string description);
    event Withdrawal(uint256 indexed piggyBankId, uint256 amount, string description);
    event PiggyBankUnlocked(uint256 indexed id);

    modifier onlyOwner(uint256 _piggyBankId) {
        require(piggyBanks[_piggyBankId].owner == msg.sender, "Not the owner of this piggy bank");
        _;
    }

    modifier piggyBankExists(uint256 _piggyBankId) {
        require(piggyBanks[_piggyBankId].exists, "Piggy bank does not exist");
        _;
    }

    function createPiggyBank(
        string memory _name,
        uint256 _targetAmount,
        uint256 _lockUntil
    ) external {
        require(_targetAmount > 0, "Target amount must be greater than 0");
        require(_lockUntil > block.timestamp, "Lock date must be in the future");
        
        uint256 id = nextPiggyBankId++;
        
        piggyBanks[id] = PiggyBankData({
            id: id,
            name: _name,
            targetAmount: _targetAmount,
            currentAmount: 0,
            lockUntil: _lockUntil,
            isLocked: true,
            owner: msg.sender,
            exists: true
        });
        
        userPiggyBanks[msg.sender].push(id);
        
        emit PiggyBankCreated(id, msg.sender, _name, _targetAmount, _lockUntil);
    }

    function deposit(uint256 _piggyBankId, string memory _description) 
        external 
        payable 
        onlyOwner(_piggyBankId) 
        piggyBankExists(_piggyBankId) 
    {
        require(msg.value > 0, "Deposit amount must be greater than 0");
        
        piggyBanks[_piggyBankId].currentAmount += msg.value;
        
        transactions[nextTransactionId] = Transaction({
            id: nextTransactionId,
            piggyBankId: _piggyBankId,
            amount: msg.value,
            isDeposit: true,
            timestamp: block.timestamp,
            description: _description
        });
        
        nextTransactionId++;
        
        emit Deposit(_piggyBankId, msg.value, _description);
    }

    function withdraw(uint256 _piggyBankId, uint256 _amount, string memory _description) 
        external 
        onlyOwner(_piggyBankId) 
        piggyBankExists(_piggyBankId) 
    {
        require(_amount > 0, "Withdrawal amount must be greater than 0");
        require(_amount <= piggyBanks[_piggyBankId].currentAmount, "Insufficient balance");
        
        // Check if piggy bank is unlocked
        if (piggyBanks[_piggyBankId].isLocked) {
            require(block.timestamp >= piggyBanks[_piggyBankId].lockUntil, "Piggy bank is still locked");
            piggyBanks[_piggyBankId].isLocked = false;
            emit PiggyBankUnlocked(_piggyBankId);
        }
        
        piggyBanks[_piggyBankId].currentAmount -= _amount;
        
        transactions[nextTransactionId] = Transaction({
            id: nextTransactionId,
            piggyBankId: _piggyBankId,
            amount: _amount,
            isDeposit: false,
            timestamp: block.timestamp,
            description: _description
        });
        
        nextTransactionId++;
        
        payable(msg.sender).transfer(_amount);
        
        emit Withdrawal(_piggyBankId, _amount, _description);
    }

    function getUserPiggyBanks(address _user) external view returns (uint256[] memory) {
        return userPiggyBanks[_user];
    }

    function getPiggyBank(uint256 _piggyBankId) external view returns (PiggyBankData memory) {
        require(piggyBanks[_piggyBankId].exists, "Piggy bank does not exist");
        return piggyBanks[_piggyBankId];
    }

    function getTransaction(uint256 _transactionId) external view returns (Transaction memory) {
        return transactions[_transactionId];
    }

    function getTotalUserSavings(address _user) external view returns (uint256) {
        uint256[] memory userBanks = userPiggyBanks[_user];
        uint256 total = 0;
        
        for (uint256 i = 0; i < userBanks.length; i++) {
            total += piggyBanks[userBanks[i]].currentAmount;
        }
        
        return total;
    }

    function isPiggyBankUnlocked(uint256 _piggyBankId) external view returns (bool) {
        return !piggyBanks[_piggyBankId].isLocked || block.timestamp >= piggyBanks[_piggyBankId].lockUntil;
    }
}
