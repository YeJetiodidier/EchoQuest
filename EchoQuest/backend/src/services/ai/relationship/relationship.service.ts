class RelationshipService {

  friendship = 0;

  increaseFriendship(
    amount:number
  ) {

    this.friendship += amount;

  }

  getFriendship() {

    return this.friendship;

  }

}

export default
new RelationshipService();