import { BaseScreen } from './base.screen';

export class StoresScreen extends BaseScreen {
  protected readonly loadedMarker = 'stores-title';

  get findNearest() { return this.id('stores-find'); }
  get nearestName() { return this.id('stores-nearest-name'); }
  get nearestCity() { return this.id('stores-nearest-city'); }
  get nearestDistance() { return this.id('stores-nearest-distance'); }
  get coordinates() { return this.id('stores-coordinates'); }
  get deniedMessage() { return this.id('stores-denied'); }
  get errorMessage() { return this.id('stores-error'); }

  async findNearestStore(): Promise<void> {
    await this.findNearest.tap();
  }
}
