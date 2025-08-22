import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Contact } from './entities/contact.entity';
import { Repository } from 'typeorm';
import { EmailService } from 'src/email/email.service';
import { UpdateManyContact } from 'src/interface/contact.interfacce';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(Contact)
    private readonly contactRepository: Repository<Contact>,
    private emailService: EmailService,
  ) {}

  async findAll(): Promise<Contact[]> {
    return await this.contactRepository.find({order: {createdAt: 'DESC'}});
  }

  async findOne(id: number): Promise<Contact | null> {
    return await this.contactRepository.findOneBy({ id });
  }

  async findByEmail(email: string): Promise<Contact[]> {
    return await this.contactRepository.findBy({ email });
  }

  async create(createContactDto: CreateContactDto) {
    await this.emailService.sendEmail(createContactDto);
    const contact = this.contactRepository.create(createContactDto);
    return await this.contactRepository.save(contact);
  }

  async update(
    id: number,
    updateContactDto: UpdateContactDto | UpdateManyContact,
  ): Promise<Contact> {
    const contact = await this.contactRepository.findOneBy({ id });
    if (contact) {
      this.contactRepository.merge(contact, updateContactDto);
      return this.contactRepository.save(contact);
    } else {
      throw new NotFoundException(`Mail not found`);
    }
  }
  
  async updateManyContact(data: UpdateManyContact[], action: string) {
    const fieldMap: Record<string, string> = {
      read: 'read',
      saved: 'saved',
      archived: 'archived',
      deleted: 'deleted',
      spam: 'spam',
    };
  
    const field = fieldMap[action];
    if (!field) {
      console.log(`Sorry, we are out of ${action}.`);
      return;
    }
  
    await Promise.all(
      data.map((mail) => {
        const newData = { ...mail, [field]: true };
        return this.update(newData.id, newData);
      })
    );
  
    return this.findAll();
  }
  

  async remove(id: number): Promise<{ affected?: number | null }> {
    return this.contactRepository.delete(id);
  }
}
